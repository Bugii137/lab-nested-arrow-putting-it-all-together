function createLoginTracker(userInfo) {
  
  let attemptCount = 0

  const passwordAttempt = (passwordAttempt) => {

    if(attemptCount >=4) {
      return "Account locked due to too many failed login attempts"
    }
    attemptCount ++;

    if(passwordAttempt === userInfo.password) {
      return "Login Successful"
    } else {
      return `Attempt ${attemptCount}: Login failed`
    }

    return passwordAttempt
  }


}

//////////////////
module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};


const tracker = createLoginTracker({
  username: "user1",
  password: "password123"
});


