

// const endpoints = {

//     login: 'api/auth/candidateLogin',
//     register: 'api/auth/candidateSignup',
//     sendEmailOtp: 'api/auth/send-email-otp',
//     verifyEmailOtp: "api/auth/verify-email-otp",
//     sendMobileOtp: "api/auth/send-mobile-otp",
//     verifyMobileOtp: "api/auth/verify-mobile-otp",
//     Syllabus: 'api/syllabus/upload',
//     uploadPQP: 'api/pqp/pqpupload',
//     uploadAnswer: 'api/answerkey/uploadbyAnswer',
//     uploadResult: 'api/result/Resultupload',
//     uploadCutoff: 'api/cutoff/upload',
//     createJobpost: 'jobpost/create',
//     getJobNotification: 'jobpost/search?jobCategory=',
//     getAllSyllabus: "api/syllabus/GetAllSyllabus",
//     getAllPQP: "api/pqp/get/allPQPs",
//     getAllAnswerKeys: "api/answerkey/getallAnswerKeys",
//     getAllResults: "api/result/all",
//     getAllCutOffs: "api/cutoff/getAllCutOff",
//     // getCandidateOTRAS: "api/candidate/GetProfileByCandidateId?candidateId=",
//     getCandidateOTRAS: "/api/auth/getCandidateById?candidateId=",
//     getCandidateById: "/api/auth/getCandidateById?candidateId=",
//   getCandidateByOTRAS_ID: "/api/auth/getCandidateByOTRAS_ID?otrasId=",

//     payment: "api/payment/create-checkout-session",
//     paymentSucess: "api/payment/application/submit",
//     DownloadAdminCard: "api/admit-card/all-by-candidate?candidateProfileId=",
//     getuserDataOtr: "api/admit-card/all-by-candidate?candidateProfileId=",
//     getCategories: "jobpost/categories",
//     getResults: "examAssignment/resultsByCandidate?candidateId=",
//     getStudentResults: "examAssignment/getResultByRollNo?examRollNo=",

// }

// export default endpoints

const endpoints = {
    // AUTH endpoints - remove 'api/' prefix since backend handles it
    login: '/backend/api/auth/candidateLogin',
    register: '/backend/api/auth/candidateSignup',
    sendEmailOtp: '/backend/api/auth/send-email-otp',
    verifyEmailOtp: "/backend/api/auth/verify-email-otp",
    sendMobileOtp: "/backend/api/auth/send-mobile-otp",
    verifyMobileOtp: "/backend/api/auth/verify-mobile-otp",
    
    // SYLLABUS endpoints
    Syllabus: '/backend/syllabus/upload',
    getAllSyllabus: "/backend/syllabus/GetAllSyllabus",
    
    // PQP endpoints
    uploadPQP: '/backend/pqp/pqpupload',
    getAllPQP: "/backend/pqp/get/allPQPs",
    
    // ANSWER KEY endpoints
    uploadAnswer: '/backend/answerkey/uploadbyAnswer',
    getAllAnswerKeys: "/backend/answerkey/getallAnswerKeys",
    
    // RESULT endpoints
    uploadResult: '/backend/result/Resultupload',
    getAllResults: "/backend/result/all",
    getResults: "/backend/examAssignment/resultsByCandidate?candidateId=",
    getStudentResults: "/backend/examAssignment/getResultByRollNo?examRollNo=",
    
    // CUTOFF endpoints
    uploadCutoff: '/backend/cutoff/upload',
    getAllCutOffs: "/backend/cutoff/getAllCutOff",
    
    // JOB POST endpoints
    createJobpost: '/backend/jobpost/create',
    getJobNotification: '/backend/jobpost/search?jobCategory=',
    getCategories: "/backend/jobpost/categories",
    
    // CANDIDATE endpoints
    getCandidateOTRAS: "/backend/auth/getCandidateById?candidateId=",
    getCandidateById: "/backend/auth/getCandidateById?candidateId=",
    getCandidateByOTRAS_ID: "/backend/auth/getCandidateByOTRAS_ID?otrasId=",
    
    // PAYMENT endpoints
    payment: "/backend/payment/create-checkout-session",
    paymentSucess: "/backend/payment/application/submit",
    
    // ADMIT CARD endpoints
    DownloadAdminCard: "/backend/admit-card/all-by-candidate?candidateProfileId=",
    getuserDataOtr: "/backend/admit-card/all-by-candidate?candidateProfileId=",
}

export default endpoints