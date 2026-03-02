const BASE_URL = "http://localhost:3001";

// export const registerUser = async (userData) => {
//   const response = await fetch(`${BASE_URL}/users`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(userData)
//   });

//   let data = {};
//   try {
//     data = await response.json();
//   } catch {
//     data = {};
//   }

//   return { response, data };
// };


//LOGIN PAGE 

export const checkAcc = async (loginInfo) => {
  const response = await fetch (`${BASE_URL}/users?email=${loginInfo.email}&password=${loginInfo.password}`);

  let data = {};
  try{
    data = await response.json();
  }
  catch{
    data = {};
  }

  return { response: { ok: data.length > 0 }, data };
};

//create new group appi

export const createNewGroup = async (newGroupData) => {
  const response = await fetch(`${BASE_URL}/groups`, {
    method: "POST",
    headers: {
      "Content-Type":"application/json"
    },
    body: JSON.stringify(newGroupData)
  });

  let data={};
  try{
    data = await response.json();
  }
  catch{
    data = {};
  }

  return { response, data };
};


//Get method for home page

export const fetchGroups = async () => {
  const response = await fetch(`${BASE_URL}/groups`, {
    method: "GET",
    headers: {
      "Content-Type":"application/json"
    }
  }
  );
  const data = await response.json();

  return { response, data };
}





// // set up username
export const createUsername = async (username) => {
  const response = await fetch (`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(username)
  });

  let data = {};
  try{
    data = await response.json();
  }
  catch{
    data = {};
  }

  return { response, data };
};

// //fetch username

// export const fetchUsername = async () => {
//   const response = await fetch(`${BASE_URL}/username`, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json"
//     }
//   }
// );
//   const data = await response.json();

//   return { response, data };
// };

export const fetchUsername = async () => {
  const response = await fetch("http://localhost:3001/users");
  const data = await response.json();
  return { response, data };
};