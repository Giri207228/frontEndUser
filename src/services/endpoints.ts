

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



// const endpoints = {
 
//     login: '/api/OTRAS_Demo/api/auth/candidateLogin',

//     register: '/api/OTRAS_Demo/api/auth/candidateSignup',
 
//     //sendEmailOtp: '/api/OTRAS_Demo/api/auth/send-email-otp',
// sendEmailOtp: '/api/auth/send-email-otp',
//     verifyEmailOtp: "/api/OTRAS_Demo/api/auth/verify-email-otp",
 
//     sendMobileOtp: "/api/OTRAS_Demo/api/auth/send-mobile-otp",

//     verifyMobileOtp: "/api/OTRAS_Demo/api/auth/verify-mobile-otp",
 
//     Syllabus: '/api/OTRAS_Demo/api/syllabus/upload',

//     uploadPQP: '/api/OTRAS_Demo/api/pqp/pqpupload',

//     uploadAnswer: '/api/OTRAS_Demo/api/answerkey/uploadbyAnswer',

//     uploadResult: '/api/OTRAS_Demo/api/result/Resultupload',

//     uploadCutoff: '/api/OTRAS_Demo/api/cutoff/upload',
 
//     createJobpost: '/api/OTRAS_Demo/jobpost/create',

//     getJobNotification: '/api/OTRAS_Demo/jobpost/search?jobCategory=',

//     getAllSyllabus: "/api/OTRAS_Demo/api/syllabus/GetAllSyllabus",

//     getAllPQP: "/api/OTRAS_Demo/api/pqp/get/allPQPs",

//     getAllAnswerKeys: "/api/OTRAS_Demo/api/answerkey/getallAnswerKeys",

//     getAllResults: "/api/OTRAS_Demo/api/result/all",

//     getAllCutOffs: "/api/OTRAS_Demo/api/cutoff/getAllCutOff",
 
//     getCandidateOTRAS: "/api/OTRAS_Demo/api/auth/getCandidateById?candidateId=",

//     getCandidateById: "/api/OTRAS_Demo/api/auth/getCandidateById?candidateId=",

//     getCandidateByOTRAS_ID: "/api/OTRAS_Demo/api/auth/getCandidateByOTRAS_ID?otrasId=",
 
//     payment: "/api/OTRAS_Demo/api/payment/create-checkout-session",

//     paymentSucess: "/api/OTRAS_Demo/api/payment/application/submit",
 
//     DownloadAdminCard: "/api/OTRAS_Demo/api/admit-card/all-by-candidate?candidateProfileId=",

//     getuserDataOtr: "/api/OTRAS_Demo/api/admit-card/all-by-candidate?candidateProfileId=",
 
//     getCategories: "/api/OTRAS_Demo/jobpost/categories",
 
//     getResults: "/api/OTRAS_Demo/examAssignment/resultsByCandidate?candidateId=",

//     getStudentResults: "/api/OTRAS_Demo/examAssignment/getResultByRollNo?examRollNo=",

// }
 
// export default endpoints;

 
const endpoints = {
    // AUTH endpoints (All must start with /api/auth or similar, NO /OTRAS_Demo)
    login: '/api/auth/candidateLogin',
    register: '/api/auth/candidateSignup',
    
    // sendEmailOtp: '/api/auth/send-email-otp',
    // verifyEmailOtp: "/api/auth/verify-email-otp",

    // sendMobileOtp: "/api/auth/send-mobile-otp",
    // verifyMobileOtp: "/api/auth/verify-mobile-otp",

  sendEmailOtp: '/backend/api/auth/send-email-otp',
    verifyEmailOtp: "/backend/api/auth/verify-email-otp",

    sendMobileOtp: "/backend/api/auth/send-mobile-otp",
    verifyMobileOtp: "/backend/api/auth/verify-mobile-otp",

    // OTHER API endpoints (JobPost is at root /jobpost, others are /api/...)
    Syllabus: '/api/syllabus/upload',
    uploadPQP: '/api/pqp/pqpupload',
    uploadAnswer: '/api/answerkey/uploadbyAnswer',
    uploadResult: '/api/result/Resultupload',
    uploadCutoff: '/api/cutoff/upload',
    
    createJobpost: '/jobpost/create', // Assuming jobpost controller is mapped directly at /jobpost
    getJobNotification: '/jobpost/search?jobCategory=', 

    getAllSyllabus: "/api/syllabus/GetAllSyllabus",
    getAllPQP: "/api/pqp/get/allPQPs",
    getAllAnswerKeys: "/api/answerkey/getallAnswerKeys",
    getAllResults: "/api/result/all",
    getAllCutOffs: "/api/cutoff/getAllCutOff",
    
    getCandidateOTRAS: "/api/auth/getCandidateById?candidateId=",
    getCandidateById: "/api/auth/getCandidateById?candidateId=",
    getCandidateByOTRAS_ID: "/api/auth/getCandidateByOTRAS_ID?otrasId=",
    
    payment: "/api/payment/create-checkout-session",
    paymentSucess: "/api/payment/application/submit",
    
    DownloadAdminCard: "/api/admit-card/all-by-candidate?candidateProfileId=",
    getuserDataOtr: "/api/admit-card/all-by-candidate?candidateProfileId=",
    
    getCategories: "/jobpost/categories",
    
    getResults: "/examAssignment/resultsByCandidate?candidateId=",
    getStudentResults: "/examAssignment/getResultByRollNo?examRollNo=",
}
export default endpoints;

