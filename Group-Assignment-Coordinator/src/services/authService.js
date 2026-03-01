export const registerUser = async (userData) => {
  const response = await fetch("http://localhost:3001/users", {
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
  const response = await fetch (`http://localhost:3001/users?email=${loginInfo.email}&password=${loginInfo.password}`);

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
  const response = await fetch("http://localhost:3001/groups", {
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
  const response = await fetch("http://localhost:3001/groups", {
    method: "GET",
    headers: {
      "Content-Type":"application/json"
    }
  }
  );
  const data = await response.json();

  return { response, data };
}