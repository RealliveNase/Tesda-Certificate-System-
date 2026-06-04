export type CredentialRecord={id:string;name:string;primary:string;secondary:string;issuer:string;region:string;status:string;details:readonly string[];protectedFields:string;hashInput:string;storedHash:string|null;revoked:boolean;publicOnly:boolean};
export type ProjectConfig=typeof project;
export const project={
  number:"34",
  slug:"34-tesda-certificate-system",
  title:"TESDA Blockchain Certificate System",
  productName:"TESDA Skills Passport",
  logo:{mark:"SP",label:"Skills Passport",walletSuffix:"TESD"},
  subtitle:"A Stellar-backed skills passport where TESDA certificates expose safe public training details, trainer signatures, skill levels, and OFW-ready verification links.",
  audience:"For TESDA offices, training centers, employers, OFW agencies, and skilled workers.",
  problem:"Forged TESDA certificates let untrained workers claim skills in electrical, welding, plumbing, and other safety-critical jobs.",
  impact:"Employers verify the training center, course, trainer signature, skill level, completion date, and revocation status instantly.",
  primaryAction:"Verify certificate",
  layout:"skills",
  accent:"#b45309",
  searchPlaceholder:"Try Rafael Aquino, SMAW NC II, gold, trainer signed",
  filters:["Verified","Revoked","Gold","OFW Ready","Region IV-A"],
  requiresConsent:false,
  consentText:"TESDA safe public certificate fields are visible; private learner notes remain hashed.",
  metrics:[
    {value:"3",label:"skill levels supported: bronze, silver, gold"},
    {value:"5 sec",label:"QR certificate verification target"},
    {value:"100%",label:"certificates include trainer signature hash"},
    {value:"24/7",label:"OFW verification endpoint for foreign employers"}
  ],
  workflow:[
    {title:"Training center issuance",body:"Accredited TESDA centers publish course, skill level, completion date, trainer signature hash, and assessment evidence hash."},
    {title:"Skills passport QR",body:"Workers receive a portable QR profile for employers in the Philippines and abroad."},
    {title:"Practical assessment proof",body:"Assessment evidence is hashed so employers can confirm the certificate came from real evaluated work."},
    {title:"Fraud and renewal controls",body:"Revoked, expired, or renewal-required certificates are flagged on every scan."}
  ],
  integrations:[
    {name:"TESDA regional centers",body:"Issuer wallet onboarding and center accreditation status."},
    {name:"Trainer registry",body:"Trainer signature hash confirms the named trainer approved the completion record."},
    {name:"OFW employer verifier",body:"English verification page for overseas employers and agencies."},
    {name:"Public skill directory",body:"Region, course, and skill level search for verified workers who opt in."}
  ],
  records:[
    {id:"34-001",name:"Rafael G. Aquino",primary:"Shielded Metal Arc Welding NC II",secondary:"Completed 2024-11-18",issuer:"TESDA Region IV-A",region:"Region IV-A",status:"Verified",details:["Gold level","Trainer signature T-SIG-8842","OFW ready"],protectedFields:"name, course, skill level, training center, completion date, trainer signature hash, assessment hash, expiry date",hashInput:"Rafael G. Aquino|SMAW NC II|Gold|TESDA IV-A|2024-11-18|trainer:8842|assessment:34-001|2027-11-18",storedHash:null,revoked:false,publicOnly:true},
    {id:"34-002",name:"Mariel F. Ong",primary:"Electrical Installation and Maintenance NC II",secondary:"Completed 2025-02-08",issuer:"TESDA Cebu",region:"Region VII",status:"Verified",details:["Silver level","Trainer signature T-SIG-1290","Renewal 2028"],protectedFields:"name, course, skill level, training center, completion date, trainer signature hash, assessment hash, expiry date",hashInput:"Mariel F. Ong|EIM NC II|Silver|TESDA Cebu|2025-02-08|trainer:1290|assessment:34-002|2028-02-08",storedHash:null,revoked:false,publicOnly:true},
    {id:"34-003",name:"Claimed Worker 77",primary:"Plumbing NC II",secondary:"Fake certificate scan",issuer:"Unregistered center",region:"NCR",status:"Fraud",details:["Center not accredited","Trainer signature missing","Employer warning"],protectedFields:"name, course, skill level, training center, completion date, trainer signature hash, assessment hash, expiry date",hashInput:"Claimed Worker 77|Plumbing NC II|Bronze|Unknown|2025-01-10|trainer:none|assessment:none|2028-01-10",storedHash:"stellar:feedface",revoked:false,publicOnly:true}
  ],
  ledger:[
    {time:"2026-05-23 11:02",event:"Skill passport issued",actor:"TESDA Region IV-A",record:"Rafael G. Aquino",tx:"ST34A7712D"},
    {time:"2026-05-23 11:08",event:"OFW verifier scan",actor:"Doha Contractor",record:"Rafael G. Aquino",tx:"ST34B4219A"},
    {time:"2026-05-23 11:19",event:"Trainer proof checked",actor:"TESDA Cebu",record:"Mariel F. Ong",tx:"ST34C4E11F"},
    {time:"2026-05-23 11:31",event:"Fake center flagged",actor:"Employer Verifier",record:"Claimed Worker 77",tx:"ST34D9B81E"}
  ],
  action:{title:"Issue Skills Passport",body:"Publish a TESDA certificate with trainer signature, skill rating, assessment hash, and expiry metadata.",submit:"Issue certificate",success:"Skills passport issued with QR verifier, trainer proof, and OFW-ready public profile.",fields:[
    {label:"Worker and course",name:"worker",placeholder:"Rafael G. Aquino, SMAW NC II"},
    {label:"Skill rating",name:"rating",placeholder:"Gold"},
    {label:"Training proof",name:"proof",type:"textarea",placeholder:"Training center, trainer ID, assessment hash, completion date"}
  ]},
  batch:{title:"Contractor Crew Verification",body:"Paste worker certificate rows to simulate a foreman checking an entire skilled crew.",placeholder:"Rafael G. Aquino, SMAW NC II, Gold\nMariel F. Ong, EIM NC II, Silver",submit:"Verify crew"},
  signal:{title:"Portable skills proof",body:"This project adds skill levels, trainer signatures, assessment evidence hashes, and OFW verification on top of basic certificate issuance.",items:["Skill level","Trainer proof","OFW QR"]},
  contractMethods:["issue_skill_passport(record_id, certificate_record)","get_skill_passport(record_id)","verify_trainer_signature(record_id, trainer_hash)","revoke_certificate(record_id)","set_skill_level(record_id, level)"],
  stellar:{caip2:"stellar:testnet",network:"testnet",rpcUrl:"https://soroban-testnet.stellar.org",horizonUrl:"https://horizon-testnet.stellar.org",contractAlias:"CTESDA-SKILL-34",contractModule:"SkillsCertificate",anchor:"TESDA regional training center anchor",finality:"3-5 seconds",asset:"XLM + USDC:SAC",paymentRail:"x402 paid verification API"},
  standards:["SEP-0010","SEP-0041","SEP-0048","CAP-0058","CAP-0059"],
  zk:{enabled:false,statement:"Future ZK mode can prove minimum skill level without exposing private assessment remarks.",primitive:"Commitment + nullifier registry"}
} as const;
