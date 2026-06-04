#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct SkillPassport {
    pub issuer: Address,
    pub worker_name: String,
    pub course_name: String,
    pub training_center: String,
    pub completion_date: String,
    pub trainer_signature_hash: BytesN<32>,
    pub assessment_hash: BytesN<32>,
    pub skill_level: String,
    pub expiry_date: String,
    pub status: u32,
    pub issued_ledger: u32,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Passport(BytesN<32>),
    Trainer(BytesN<32>),
    Nullifier(BytesN<32>),
}

#[contractevent(topics = ["skill_passport_issued"])]
pub struct SkillPassportIssuedEvent {
    pub record_id: BytesN<32>,
    pub issuer: Address,
    pub assessment_hash: BytesN<32>,
}

#[contractevent(topics = ["certificate_revoked"])]
pub struct CertificateRevokedEvent {
    pub record_id: BytesN<32>,
    pub admin: Address,
}

#[contract]
pub struct SkillsCertificate;

#[contractimpl]
impl SkillsCertificate {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn issue_skill_passport(
        env: Env,
        issuer: Address,
        record_id: BytesN<32>,
        worker_name: String,
        course_name: String,
        training_center: String,
        completion_date: String,
        trainer_signature_hash: BytesN<32>,
        assessment_hash: BytesN<32>,
        skill_level: String,
        expiry_date: String,
    ) -> SkillPassport {
        issuer.require_auth();
        let passport = SkillPassport {
            issuer: issuer.clone(),
            worker_name,
            course_name,
            training_center,
            completion_date,
            trainer_signature_hash: trainer_signature_hash.clone(),
            assessment_hash: assessment_hash.clone(),
            skill_level,
            expiry_date,
            status: 1,
            issued_ledger: env.ledger().sequence(),
        };
        env.storage().persistent().set(&DataKey::Passport(record_id.clone()), &passport);
        env.storage().persistent().set(&DataKey::Trainer(trainer_signature_hash), &true);
        SkillPassportIssuedEvent { record_id, issuer, assessment_hash }.publish(&env);
        passport
    }

    pub fn get_skill_passport(env: Env, record_id: BytesN<32>) -> Option<SkillPassport> {
        env.storage().persistent().get(&DataKey::Passport(record_id))
    }

    pub fn verify_trainer_signature(env: Env, trainer_signature_hash: BytesN<32>) -> bool {
        env.storage().persistent().has(&DataKey::Trainer(trainer_signature_hash))
    }

    pub fn revoke_certificate(env: Env, admin: Address, record_id: BytesN<32>) -> SkillPassport {
        admin.require_auth();
        let mut passport: SkillPassport = env.storage().persistent().get(&DataKey::Passport(record_id.clone())).unwrap();
        passport.status = 2;
        env.storage().persistent().set(&DataKey::Passport(record_id.clone()), &passport);
        CertificateRevokedEvent { record_id, admin }.publish(&env);
        passport
    }

    pub fn register_zk_nullifier(env: Env, subject: Address, nullifier: BytesN<32>) {
        subject.require_auth();
        if env.storage().persistent().has(&DataKey::Nullifier(nullifier.clone())) {
            panic!("nullifier already used")
        }
        env.storage().persistent().set(&DataKey::Nullifier(nullifier), &true);
    }
}
