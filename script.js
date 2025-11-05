const questions = [
  {
    "q": "What is the origin of the word \"Patent\"?",
    "options": [
      "To promote technological innovation and transfer",
      "To open",
      "To limit the use of inventions",
      "To disclose"
    ],
    "answerIndex": 2
  },
  {
    "q": "What does the word \"Patene\" mean in Latin?",
    "options": [
      "Global",
      "To keep inventions secret",
      "Territorial",
      "To grant exclusive rights to the inventor"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the primary purpose of Patent System?",
    "options": [
      "It can be enforced only in the country where it is granted.",
      "International",
      "It is territorial in nature",
      "Universal"
    ],
    "answerIndex": 0
  },
  {
    "q": "What type of right is a patent?",
    "options": [
      "It becomes open to the public for free use",
      "It is granted for an unlimited period.",
      "It can only be used with the government\u2019s permission",
      "It provides exclusivity to the patent holder."
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is NOT a feature of a patent right?",
    "options": [
      "A new and useful machine",
      "It remains the property of the patent holder",
      "A new substance produced by manufacture",
      "It is automatically renewed for another 20 years"
    ],
    "answerIndex": 1
  },
  {
    "q": "What happens to a patented invention after the patent expires?",
    "options": [
      "When there is a high market potential",
      "A process to improve a known apparatus",
      "When the invention is easy to reverse engineer",
      "Aesthetic creations"
    ],
    "answerIndex": 0
  },
  {
    "q": "Which of the following cannot be patented?",
    "options": [
      "The employer",
      "When the invention aligns with business strategy",
      "Both the employee and employer jointly",
      "When investors are interested in the invention"
    ],
    "answerIndex": 3
  },
  {
    "q": "In which of the following cases is a patent not advisable?",
    "options": [
      "The invention is simple to understand",
      "The employee",
      "The invention is not easily deduced by someone skilled in the field",
      "The government"
    ],
    "answerIndex": 2
  },
  {
    "q": "Who typically owns the rights to a patent in the case of an employee invention?",
    "options": [
      "It must be based on existing technology",
      "The invention is hidden from public view",
      "It must have a practical application",
      "The invention is legally protected"
    ],
    "answerIndex": 0
  },
  {
    "q": "What does \"non-obviousness\" in a patent requirement mean?",
    "options": [
      "The invention must only be used in manufacturing",
      "It must not be part of the prior art",
      "The invention must be theoretical",
      "It must be easy to understand"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is a key requirement for an invention to be considered \"new\" or \"novel\"?",
    "options": [
      "A new machine",
      "The invention must be aesthetically pleasing",
      "A new chemical process",
      "The invention must be useful and provide a practical benefit"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is meant by \"capable of industrial application\"?",
    "options": [
      "The cost of the application",
      "A scientific theory",
      "The probability of obtaining commercially useful protection",
      "A new method of manufacture"
    ],
    "answerIndex": 3
  },
  {
    "q": "Which of the following is NOT an example of patentable subject matter?",
    "options": [
      "New and useful products",
      "The inventor's personal preferences",
      "Inventive processes",
      "The ease of drafting the application"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which factor is crucial in deciding whether to file a patent application?",
    "options": [
      "Keeping the invention secret",
      "Discoveries of natural substances",
      "Avoiding the need for commercialization",
      "Chemical compositions"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is excluded from patentability according to most national laws?",
    "options": [
      "The patent is automatically renewed",
      "Gaining legal protection and potential financial returns",
      "The patent is transferred to the government",
      "Transferring ownership to the government"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the main benefit of disclosing an invention through the patent system?",
    "options": [
      "It reduces competition",
      "The patent expires",
      "It enhances the company's economic health",
      "The patent is reassigned to another inventor"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the consequence of not paying the required maintenance fees for a patent?",
    "options": [
      "The person who conceived the invention",
      "It hinders technological progress",
      "The person who filed the patent application",
      "It increases the cost of innovation"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is an advantage of a strong patent portfolio?",
    "options": [
      "Artistic work related to the invention",
      "The company that funded the research",
      "Previous patents filed by the same inventor",
      "The government authority granting the patent"
    ],
    "answerIndex": 2
  },
  {
    "q": "Who is considered the inventor in the context of a patent application?",
    "options": [
      "Keeping the invention as a trade secret",
      "All relevant technical knowledge available to the public before the filing date",
      "Filing a copyright application instead",
      "Any invention made in the same field"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is \"prior art\" in the context of patent law?",
    "options": [
      "It ensures the invention is kept secret",
      "Publicly disclosing the invention",
      "It provides enough detail for someone skilled in the field to carry out the invention",
      "Assigning the invention to another inventor"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is a possible alternative to filing a patent application?",
    "options": [
      "One co-owner can license the patent without the consent of others",
      "It allows others to replicate the invention",
      "The patent is automatically revoked",
      "It limits the scope of the patent"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the significance of the \"disclosure requirement\" in a patent application?",
    "options": [
      "A method of performing a mental act",
      "Each co-owner must consent to any licensing or enforcement of the patent",
      "A machine used in agriculture",
      "The government takes over ownership"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is the effect of joint ownership on a patent?",
    "options": [
      "The company funding the research",
      "A novel chemical composition",
      "The government",
      "A process for manufacturing a new product"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is NOT typically covered under patent law?",
    "options": [
      "A patent application claiming priority from another country",
      "The first inventor",
      "A patent application without claiming priority from any other application",
      "The first person to file a patent application"
    ],
    "answerIndex": 0
  },
  {
    "q": "In most countries, patents are granted to which of the following?",
    "options": [
      "An application claiming priority from a previously filed application in a non-convention country",
      "A patent application with multiple inventions",
      "An application for minor modifications of an existing patent",
      "A patent application for a provisional patent"
    ],
    "answerIndex": 3
  },
  {
    "q": "What is an Ordinary Application?",
    "options": [
      "Only a complete specification",
      "An application for a new invention without priority",
      "A priority document and its English translation, if required",
      "An application claiming priority from a previously filed application in a convention country"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is a Convention Application?",
    "options": [
      "Patent Convention Treaty",
      "Only a provisional specification",
      "Priority Country Treaty",
      "A detailed technical report"
    ],
    "answerIndex": 3
  },
  {
    "q": "What is required when filing a Convention Application in India?",
    "options": [
      "Up to 100 countries",
      "Patent Cooperation Treaty",
      "Up to 120 countries",
      "Patent Cooperation Transaction"
    ],
    "answerIndex": 2
  },
  {
    "q": "What does PCT stand for?",
    "options": [
      "Faster patent processing",
      "Up to 142 countries",
      "Immediate grant of a global patent",
      "Up to 160 countries"
    ],
    "answerIndex": 1
  },
  {
    "q": "How many countries can a PCT International Application are validated in?",
    "options": [
      "Legal status of the invention",
      "Single international application seeking protection in multiple countries",
      "Final grant of the patent",
      "Exemption from national phase entry"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the main advantage of filing a PCT International Application?",
    "options": [
      "The international application becomes void",
      "Commercial viability of the invention",
      "The patent is granted automatically",
      "Prior art citations and assessment of novelty"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is provided by a PCT International Search Report?",
    "options": [
      "A patent for a completely new invention",
      "The application is transferred to another country",
      "A patent for an improvement or modification of an existing patent",
      "The application is put on hold indefinitely"
    ],
    "answerIndex": 3
  },
  {
    "q": "What happens if the applicant does not enter the national phase within the prescribed time limit?",
    "options": [
      "When the main patent expires",
      "A patent for a similar invention filed in another country",
      "10 years after filing",
      "A patent for a group of related inventions"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is a Patent of Addition?",
    "options": [
      "An application divided out of an existing application claiming more than one invention",
      "20 years after filing",
      "An application for patent protection in a specific industry",
      "After the inventor's death"
    ],
    "answerIndex": 2
  },
  {
    "q": "When does a Patent of Addition expire?",
    "options": [
      "The date of filing of the divisional application",
      "An application for the same invention in multiple countries",
      "The date of publication of the main patent",
      "An application for a completely new invention"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is a Divisional Application?",
    "options": [
      "A document describing the invention and setting out the scope of protection",
      "The same as the parent application's priority date",
      "A legal contract between the inventor and the patent office",
      "The date of grant of the main patent"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the priority date for Divisional Applications?",
    "options": [
      "National Phase Application",
      "A document listing the countries where the patent is valid",
      "Complete Specification",
      "A summary of patent laws"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is a Patent Specification?",
    "options": [
      "Another Provisional Specification",
      "Patent Cooperation Treaty",
      "A Convention Application",
      "Provisional Specification"
    ],
    "answerIndex": 0
  },
  {
    "q": "Which document filed to establish only the earliest ownership of an invention?",
    "options": [
      "It grants the patent automatically",
      "A Complete Specification",
      "It provides an abstract of the invention",
      "A Patent of Addition"
    ],
    "answerIndex": 3
  },
  {
    "q": "What must be filed within 12 months of a Provisional Specification to obtain a patent?",
    "options": [
      "Title",
      "It describes the invention in detail, enabling others to replicate it",
      "Abstract",
      "It is used only in international patent applications"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the significance of the Complete Specification?",
    "options": [
      "Section 8",
      "Claim",
      "Section 9",
      "Background of the Invention"
    ],
    "answerIndex": 1
  },
  {
    "q": "What part of the Complete Specification defines the monopoly right of the patentee?",
    "options": [
      "A legal clause defining the scope of the patent",
      "Section 10",
      "A detailed description of the invention",
      "Section 11"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which section of the Indian Patents Act deals with Provisional and Complete Specification?",
    "options": [
      "Any person who is an inventor",
      "A brief summary of the invention within 150 words",
      "Any person who is a true and first inventor or their assignee or legal representative",
      "A list of prior art references"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is an Abstract in a Complete Specification?",
    "options": [
      "6 months",
      "12 months",
      "Any person who is a true and first inventor or their assignee or legal representative",
      "Any person who works in the Patent Office"
    ],
    "answerIndex": 1
  },
  {
    "q": "Who is entitled to apply for a patent in the National Filing Procedure?",
    "options": [
      "Immediately after filing",
      "12 months",
      "After 18 months from the filing date or priority date, whichever is earlier",
      "24 months"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is the maximum period allowed for filing the complete specification after the provisional specification?",
    "options": [
      "The patent is automatically granted",
      "After 12 months from the filing date",
      "The applicant is fined",
      "After 24 months from the filing date"
    ],
    "answerIndex": 1
  },
  {
    "q": "When is a patent application published under the National Filing Procedure?",
    "options": [
      "To provide a list of prior art documents relevant to the invention",
      "The application is treated as withdrawn",
      "To determine the renewal fee for the patent",
      "The application is published without examination"
    ],
    "answerIndex": 2
  },
  {
    "q": "What happens if the Request for Examination is not made within the prescribed period?",
    "options": [
      "International Preliminary Examination Report (IPER)",
      "To grant the patent in all PCT member countries",
      "Written Opinion of the International Searching Authority (ISA)",
      "To translate the patent application into different languages"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the purpose of the International Search Report (ISR) in the PCT filing procedure?",
    "options": [
      "6 months",
      "12 months",
      "Written Opinion of the International Searching Authority (ISA)",
      "PCT Filing Certificate"
    ],
    "answerIndex": 0
  },
  {
    "q": "Which of the following documents analyzes the potential patentability of an invention in the PCT filing procedure?",
    "options": [
      "Legal effect in all PCT member countries",
      "12 months",
      "No legal effect until the patent is granted",
      "24 months"
    ],
    "answerIndex": 2
  },
  {
    "q": "How long is the additional period provided by the PCT on top of the 12 months priority period?",
    "options": [
      "Examination of the patent",
      "Legal effect in the country of filing only",
      "Application for the patent",
      "Legal effect in a single country of the applicant\u2019s choice"
    ],
    "answerIndex": 2
  },
  {
    "q": "What does a single PCT application provide in terms of legal effect?",
    "options": [
      "Any person with an idea",
      "Opposition to the patent",
      "Only legal entities",
      "Grant and sealing of the patent"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the first major step in the patent procedure?",
    "options": [
      "In a local newspaper",
      "The true and first inventor or their legal representative",
      "In the Official Gazette or Patent Office Journals",
      "Any employee of a company"
    ],
    "answerIndex": 2
  },
  {
    "q": "Who can file an application for a patent under the Indian Patent Act, 1970?",
    "options": [
      "The patent is automatically granted",
      "On the company\u2019s website",
      "The patent is published without examination",
      "In a scientific journal"
    ],
    "answerIndex": 1
  },
  {
    "q": "Where is the publication of a patent application notified?",
    "options": [
      "3 months",
      "The application is treated as withdrawn",
      "9 months",
      "The applicant is fined"
    ],
    "answerIndex": 2
  },
  {
    "q": "What happens if no request for examination is made within the prescribed period?",
    "options": [
      "24 months",
      "6 months",
      "48 months",
      "12 months"
    ],
    "answerIndex": 1
  },
  {
    "q": "Within how many months must the First Examination Report (FER) be responded to by the applicant?",
    "options": [
      "Only the inventor",
      "36 months",
      "Only the government",
      "60 months"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the maximum period within which a request for examination must be filed from the date of priority or filing?",
    "options": [
      "2 months",
      "Any interested person",
      "4 months",
      "Only the patent examiner"
    ],
    "answerIndex": 2
  },
  {
    "q": "Who can file a pre-grant opposition to a patent?",
    "options": [
      "A simple objection",
      "3 months",
      "Only the applicant\u2019s name",
      "6 months"
    ],
    "answerIndex": 1
  },
  {
    "q": "Within how many months from the advertisement date can a pre-grant opposition be filed?",
    "options": [
      "Section 25",
      "Written statement and evidence",
      "Section 43",
      "Only the patent number"
    ],
    "answerIndex": 2
  },
  {
    "q": "What must be included in a post-grant opposition notice?",
    "options": [
      "First year",
      "Section 9",
      "Third year",
      "Section 11A"
    ],
    "answerIndex": 1
  },
  {
    "q": "Under which section of the Act is the grant and sealing of a patent handled?",
    "options": [
      "6 months",
      "Second year",
      "18 months",
      "Fifth year"
    ],
    "answerIndex": 2
  },
  {
    "q": "When is the renewal fee is payable after the grant of patent?",
    "options": [
      "First to invent",
      "12 months",
      "First to publish",
      "24 months"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is the maximum period for applying to restore a lapsed patent due to non-payment of renewal fees?",
    "options": [
      "Filing the application early",
      "First to file",
      "Publishing the invention before applying for a patent",
      "First to market"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which system is employed in patent law that prioritizes the first person to file a patent application?",
    "options": [
      "Complete Specification",
      "Keeping the invention secret",
      "Final Examination Report",
      "Consulting a patent agent"
    ],
    "answerIndex": 1
  },
  {
    "q": "What could jeopardize the chance of obtaining a patent?",
    "options": [
      "Form 1",
      "Provisional Specification",
      "Form 9",
      "Renewal Application"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is advisable for inventors to file as soon as their idea takes a definite shape?",
    "options": [
      "Declaration of inventorship",
      "Form 5",
      "Abstract of the invention",
      "Form 18"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which form is used for requesting early publication of a patent application?",
    "options": [
      "One",
      "Priority document",
      "Three",
      "Power of attorney"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which document must be submitted if the priority date is claimed in a convention application?",
    "options": [
      "Fine is imposed",
      "Two",
      "The application is deemed abandoned",
      "Four"
    ],
    "answerIndex": 1
  },
  {
    "q": "How many copies of the application form are required for filing a patent application?",
    "options": [
      "Section 7",
      "Patent is granted automatically",
      "Section 25",
      "The application is sent for re-examination"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is the penalty for not meeting the objections in the First Examination Report (FER) within 12 months?",
    "options": [
      "Form 7",
      "Section 9",
      "Form 5",
      "Section 43"
    ],
    "answerIndex": 2
  },
  {
    "q": "What section of the Patent Act outlines the grounds for opposition?",
    "options": [
      "Filing the patent too early",
      "Form 18",
      "Publicly disclosing the invention before filing for a patent",
      "Form 9"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which form is required for filing a post-grant opposition?",
    "options": [
      "Where the inventor's family lives",
      "Filing without a power of attorney",
      "Where the inventor vacations",
      "Hiring a patent agent"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is one common mistake made by inventors that could harm their patent application?",
    "options": [
      "International route",
      "Where the product is likely to be commercialized",
      "Regional route",
      "Where the inventor's competitors are located"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is a key consideration when deciding where to patent an invention?",
    "options": [
      "Selling the patent outright",
      "National route",
      "Filing a patent in multiple countries",
      "Global route"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which route involves filing a patent application in each country individually?",
    "options": [
      "It reduces legal costs",
      "Granting permission to another party to use the patented invention",
      "It simplifies the patent process",
      "Manufacturing the product yourself"
    ],
    "answerIndex": 1
  },
  {
    "q": "What does licensing a patent involve?",
    "options": [
      "Multiple licensees share the rights",
      "It provides an additional source of revenue",
      "The patent owner retains full rights",
      "It limits the market reach of the invention"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is an advantage of licensing a patent?",
    "options": [
      "Two competitors exchange rights to each other's patents",
      "A single licensee has the right to use the patented technology",
      "Selling the patent to the highest bidder",
      "The patent owner cannot use the technology"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is an exclusive license?",
    "options": [
      "A government-mandated license when public interest is involved",
      "Licensing to multiple companies",
      "A license that is automatically granted after three years",
      "Licensing without any fees"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is a compulsory license?",
    "options": [
      "Unauthorized use of the patented invention",
      "If the circumstances that led to its grant no longer exist",
      "Improving upon the patented invention",
      "After five years of the license being in effect"
    ],
    "answerIndex": 0
  },
  {
    "q": "When can a compulsory license be terminated under Indian law?",
    "options": [
      "Only the successful parts of the invention",
      "Using the invention with the owner's consent",
      "Only the final product",
      "Filing a patent in another country"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is considered an infringement of a patent?",
    "options": [
      "Certain acts related to development and submission of information are not considered infringement",
      "Complete details of the invention, including failures",
      "All uses of a patented invention are considered infringement",
      "A summary of the invention"
    ],
    "answerIndex": 1
  },
  {
    "q": "What must an inventor provide to a patent attorney for effective patent drafting?",
    "options": [
      "Injunction and damages",
      "Importing patented products is illegal",
      "License cancellation",
      "Infringement can only occur in the country of the patent holder"
    ],
    "answerIndex": 0
  },
  {
    "q": "What does Section 107A of the Indian Patent Act state?",
    "options": [
      "It is less formal and shorter than court proceedings",
      "Patent revocation",
      "It allows public scrutiny",
      "Public apology from the infringer"
    ],
    "answerIndex": 1
  },
  {
    "q": "What relief can a patentee seek in case of infringement under Indian law?",
    "options": [
      "To inform the alleged infringer of a potential patent conflict",
      "It is always free of charge",
      "To revoke the infringer's patent",
      "It guarantees a favourable outcome for the patentee"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is one advantage of arbitration in patent disputes?",
    "options": [
      "To stop infringing activities",
      "To license the patent to the infringer",
      "To terminate a patent",
      "To initiate a criminal case"
    ],
    "answerIndex": 0
  },
  {
    "q": "Why might a company choose to send a \u2018cease and desist letter\u2019?",
    "options": [
      "World Trade Organization (WTO)",
      "To grant a license",
      "European Patent Office (EPO)",
      "To enforce a compulsory license"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the purpose of a \u2018cease and desist letter\u2019?",
    "options": [
      "To file patents internationally",
      "World Intellectual Property Organization (WIPO)",
      "To enforce patent laws",
      "International Monetary Fund (IMF)"
    ],
    "answerIndex": 0
  },
  {
    "q": "Which organization provides services for alternative dispute resolution?",
    "options": [
      "Article 47",
      "To provide alternative dispute resolution services",
      "Article 45",
      "To draft patent agreements"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the role of the WIPO Arbitration and Mediation Centre?",
    "options": [
      "To protect intellectual property",
      "Article 44",
      "To increase product prices",
      "Article 46"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which article of the TRIPS agreement provides for the right to information in infringement cases?",
    "options": [
      "Shapes of products",
      "To advertise a company",
      "Generic terms",
      "To identify the source of goods or services"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the primary function of a trademark?",
    "options": [
      "It must be distinctive",
      "Personal names",
      "It should be easy to spell and pronounce",
      "Flags of nations"
    ],
    "answerIndex": 0
  },
  {
    "q": "Which of the following can be registered as a trademark in some countries?",
    "options": [
      "A trademark used for products",
      "It should be descriptive of the product and its basic component/ingredients",
      "A certification mark",
      "It should be easy to register"
    ],
    "answerIndex": 3
  },
  {
    "q": "Which of the following is NOT a characteristic of a trademark?",
    "options": [
      "5 years and renewable",
      "A mark used to distinguish services",
      "10 years and renewable",
      "A well-known mark"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is a service mark?",
    "options": [
      "Descriptive mark",
      "15 years and non-renewable",
      "Suggestive mark",
      "20 years and then expires"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is the validity period of a registered trademark?",
    "options": [
      "A three-dimensional shape",
      "Arbitrary mark",
      "A suggestive word",
      "Fanciful mark"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which type of mark is a coined or invented word with no intrinsic meaning?",
    "options": [
      "\"Kodak\" for cameras",
      "A generic term",
      "\"Apple\" for computers",
      "A coined word"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is NOT allowed for trademark registration in most jurisdictions?",
    "options": [
      "A mark used to distinguish services",
      "A generic term",
      "A mark used by a specific group of enterprises",
      "\"Sweet\" for chocolates"
    ],
    "answerIndex": 3
  },
  {
    "q": "Which of the following is an example of an arbitrary mark?",
    "options": [
      "A word",
      "A mark indicating compliance with standards",
      "A sound",
      "A well-known mark"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is a certification mark?",
    "options": [
      "Identifying the product's origin",
      "A logo",
      "Advertising the product",
      "A phrase"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following can be considered a non-traditional trademark?",
    "options": [
      "The mark is descriptive",
      "Guaranteeing the product's quality",
      "The mark is generic",
      "Reducing the cost of production"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is NOT a function of a trademark?",
    "options": [
      "\"Kodak\" for cameras",
      "The mark is fanciful",
      "\"Sunny\" for heaters",
      "The mark is deceptive"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is NOT a reason for rejecting a trademark application?",
    "options": [
      "They are easy to graphically represent",
      "\"Apple\" for computers",
      "They are more valuable than traditional trademarks",
      "\"Sweet\" for chocolates"
    ],
    "answerIndex": 3
  },
  {
    "q": "What is an example of a suggestive mark?",
    "options": [
      "The registration of the trademark",
      "They are often difficult to register",
      "The appointment of an attorney or agent",
      "They are not recognized by most countries"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is true about the registration of non-traditional trademarks?",
    "options": [
      "Ideas",
      "The use of the trademark",
      "Unpublished works",
      "The payment of the registration fee"
    ],
    "answerIndex": 2
  },
  {
    "q": "What must be authorized under Form TM-48 in the trademark registration process?",
    "options": [
      "50 years from the date of publication",
      "Original literary, dramatic, musical, artistic work",
      "The author\u2019s life plus 60 years",
      "Scientific discoveries"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is copyright primarily available for?",
    "options": [
      "The idea itself",
      "The author\u2019s life plus 70 years",
      "Methods and processes",
      "100 years after the author's death"
    ],
    "answerIndex": 2
  },
  {
    "q": "Under the Indian Copyright Act, how long is the term of protection for literary works?",
    "options": [
      "Hardware configurations",
      "The expression of an idea",
      "Software installation manuals",
      "Scientific principles"
    ],
    "answerIndex": 1
  },
  {
    "q": "What does copyright protect?",
    "options": [
      "Right to sell the work",
      "Source codes and object codes",
      "Right to license the work",
      "User interface designs"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is included under the definition of a computer program in the Copyright Act?",
    "options": [
      "Titles and short phrases",
      "Right to claim authorship",
      "Musical works",
      "Right to modify the work"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following is an example of moral rights under copyright?",
    "options": [
      "It has strict copyright restrictions",
      "Dramatic works",
      "It requires a license for use",
      "Pantomimes"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following categories is not protected by copyright?",
    "options": [
      "Freeware is not protected by copyright",
      "It allows free modification and distribution",
      "Public Domain software has no copyright protection",
      "It cannot be used commercially"
    ],
    "answerIndex": 1
  },
  {
    "q": "What is true about Public Domain software?",
    "options": [
      "Commercial Software",
      "Freeware allows modification only with restrictions",
      "Freeware",
      "Public Domain software requires payment for use"
    ],
    "answerIndex": 0
  },
  {
    "q": "What is the primary difference between Freeware and Public Domain software?",
    "options": [
      "The right to modify the work",
      "Shareware",
      "The right to prevent alteration of the work",
      "Public Domain"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which software category explicitly allows reverse engineering (decompiling) without permission?",
    "options": [
      "The technical aspects of a product",
      "The right to publish the work",
      "The ornamental or aesthetic aspects of a product",
      "The right to sell the work"
    ],
    "answerIndex": 2
  },
  {
    "q": "Under copyright law, what is an author\u2019s \"right of integrity\"?",
    "options": [
      "The shape of a product",
      "The functional features of a product",
      "The technical function of a product",
      "The marketing strategy of a product"
    ],
    "answerIndex": 2
  },
  {
    "q": "What does industrial design primarily refer to?",
    "options": [
      "Medical instruments",
      "The pattern of a product",
      "Jewelry",
      "The colour of a product"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is not typically included in industrial design protection?",
    "options": [
      "Colour",
      "Furniture",
      "Shape",
      "All of these"
    ],
    "answerIndex": 2
  },
  {
    "q": "Industrial design can be applied to which of the following products?",
    "options": [
      "It must have been published in a magazine",
      "Pattern",
      "It must be a copy of an existing design",
      "Ornamentation"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which feature of a design is considered a three-dimensional feature?",
    "options": [
      "To reduce the cost of production",
      "It must not have been made available to the public before the filing date",
      "To increase the number of employees",
      "It must be patented"
    ],
    "answerIndex": 3
  },
  {
    "q": "What is required for a design to be considered 'new'?",
    "options": [
      "A new shape for a chair",
      "To customize products for specific market segments",
      "A technical drawing of a machine",
      "To simplify the manufacturing process"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which of the following is a reason businesses invest in new and original designs?",
    "options": [
      "5 years",
      "A book cover design",
      "15 years",
      "A pattern on fabric"
    ],
    "answerIndex": 1
  },
  {
    "q": "Which of the following cannot be protected as an industrial design?",
    "options": [
      "3 months",
      "10 years",
      "12 months",
      "20 years"
    ],
    "answerIndex": 1
  },
  {
    "q": "How long does industrial design protection typically last?",
    "options": [
      "Product packaging",
      "6 months",
      "Buildings and structures",
      "18 months"
    ],
    "answerIndex": 2
  },
  {
    "q": "What is a common grace period for registering an industrial design after it has been made public?",
    "options": [
      "The technical features of a product",
      "Architectural structures",
      "The packaging of the product",
      "Furniture design"
    ],
    "answerIndex": 1
  },
  {
    "q": "What does 'industrial design' not typically include?",
    "options": [
      "Collective human rights",
      "The ornamental or aesthetic design of the product",
      "Use of existing intellectual property laws",
      "The functionality of the product"
    ],
    "answerIndex": 1
  },
  {
    "q": "What does the term 'get-up' of products refer to in industrial design?",
    "options": [
      "Develop new technological features",
      "Cultural heritage protection",
      "Obtain patents for scientific processes",
      "Commercial rights"
    ],
    "answerIndex": 2
  },
  {
    "q": "Which approach to protecting traditional knowledge emphasizes cultural heritage?",
    "options": [
      "Develop new technological features",
      "License or sell trademarks",
      "Obtain patents for scientific processes",
      "Control the aesthetic aspects of a product and prevent copying"
    ],
    "answerIndex": 1
  },
  {
    "q": "What does 'design protection' primarily allow a holder to do?",
    "options": [
      "Develop new technological features",
      "License or sell trademarks",
      "Obtain patents for scientific processes",
      "Control the aesthetic aspects of a product and prevent copying"
    ],
    "answerIndex": 1
  }
];


function buildQuiz(){
  const quizDiv = document.getElementById('quiz');
  quizDiv.innerHTML = '';
  questions.forEach((item, i) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'question';
    qDiv.innerHTML = `<strong>Q${i+1}.</strong> ${item.q}`;
    const opts = document.createElement('div');
    opts.className = 'options';
    item.options.forEach((opt, j) => {
      const label = document.createElement('label');
      label.className = 'option';
      label.innerHTML = `<input type='radio' name='q${i}' value='${j}' /> ${opt}`;
      opts.appendChild(label);
    });
    qDiv.appendChild(opts);
    quizDiv.appendChild(qDiv);
  });
}

function gradeQuiz(){
  let score = 0;
  questions.forEach((item, i) => {
    const selected = document.querySelector(`input[name=q${i}]:checked`);
    const qDiv = document.getElementsByClassName('question')[i];
    Array.from(qDiv.querySelectorAll('.option')).forEach((el, idx) => {
      el.classList.remove('correct','incorrect');
      if(item.answerIndex >= 0 && idx === item.answerIndex){
        el.classList.add('correct');
      }
    });
    if(selected){
      if(item.answerIndex >= 0 && parseInt(selected.value,10) === item.answerIndex){
        score += 1;
      } else {
        const parent = selected.closest('.option');
        if(parent) parent.classList.add('incorrect');
      }
    }
  });
  document.getElementById('score').textContent = `Score: ${score} / ${questions.length}`;
}

function revealAnswers(){
  questions.forEach((item, i) => {
    const qDiv = document.getElementsByClassName('question')[i];
    Array.from(qDiv.querySelectorAll('.option')).forEach((el, idx) => {
      el.classList.remove('incorrect');
      if(item.answerIndex >= 0 && idx === item.answerIndex) el.classList.add('correct');
    });
  });
}

// init
buildQuiz();
document.getElementById('submitBtn').addEventListener('click', gradeQuiz);
document.getElementById('revealBtn').addEventListener('click', revealAnswers);
