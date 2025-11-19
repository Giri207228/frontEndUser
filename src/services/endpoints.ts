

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

//endpoints

const endpoints = {
    login: '/api/auth/candidateLogin',
    register: '/api/auth/candidateSignup',
    candidateOTR:'/api/candidate/register',
    sendEmailOtp: '/api/auth/send-email-otp',
    verifyEmailOtp: '/api/auth/verify-email-otp',
    sendMobileOtp: '/api/auth/send-mobile-otp',
    verifyMobileOtp: '/api/auth/verify-mobile-otp',
    Syllabus: '/api/syllabus/upload',
    uploadPQP: '/api/pqp/pqpupload',
    uploadAnswer: '/api/answerkey/uploadbyAnswer',
    uploadResult: '/api/result/Resultupload',
    uploadCutoff: '/api/cutoff/upload',
    createJobpost: '/api/jobpost/create', // ✅ Added /api/
    getJobNotification: '/api/jobpost/search', // ✅ Added /api/ and removed query param
    getAllSyllabus: '/api/syllabus/GetAllSyllabus',
    getAllPQP: '/api/pqp/get/allPQPs',
    getAllAnswerKeys: '/api/answerkey/getallAnswerKeys',
    getAllResults: '/api/result/all',
    getAllCutOffs: '/api/cutoff/getAllCutOff',
    getCandidateOTRAS: '/api/auth/getCandidateById', // ✅ Added /api/
    getCandidateById: '/api/auth/getCandidateById', // ✅ Added /api/
    getCandidateByOTRAS_ID: '/api/auth/getCandidateByOTRAS_ID', // ✅ Added /api/
    payment: '/api/payment/create-checkout-session',
    paymentSucess: '/api/payment/application/submit',
    DownloadAdminCard: '/api/admit-card/all-by-candidate', // ✅ Added /api/
    getuserDataOtr: '/api/admit-card/all-by-candidate', // ✅ Added /api/
    getCategories: '/api/jobpost/categories', // ✅ Added /api/
    getResults: '/api/examAssignment/resultsByCandidate', // ✅ Added /api/
    getStudentResults: '/api/examAssignment/getResultByRollNo', // ✅ Added /api/
}

export default endpoints;