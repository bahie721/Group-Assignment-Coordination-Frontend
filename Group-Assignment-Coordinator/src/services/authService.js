export const registerUser = async (userData) => {
  const response = await fetch("http://localhost:5000/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  return { response, data };
};


//LOGIN PAGE 

export const checkAcc = async (loginInfo) => {
  const response = await fetch ("http://localhost:5000/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(loginInfo)
  });

  let data = {};
  try{
    data = await response.json;
  }
  catch{
    data = {};
  }

  return { response, data };
};