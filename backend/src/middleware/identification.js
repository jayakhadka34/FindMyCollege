// import jwt from 'jsonwebtoken'

// export async function identifier(req,res,next){
//     //getting token
// let token;
// if (req.headers.client ==='not-browser'){
//     token= req.headers.authorization
// }else{
//     token = req.cookies['Authorization']
// }
// if(!token){
//     return res.status(403).json({success:false, message:"Unauthorization"})
// }try {
//     const userToken = token.split(' ')[1]
//     const jwtVerified =jwt.verify(userToken, process.env.TOKEN_SECRET)
//     if (jwtVerified){
//         req.user = jwtVerified
//         next()
//     }else{
//         throw new Error("error in the token")
//     }
// } catch (error) {
//     console.log(error)
// }
// }

// export function isAdmin(req, res, next) {
//   if (!req.user || req.user.role !== "admin") {
//     return res
//       .status(403)
//       .json({ success: false, message: "Access denied. Admin only." });
//   }
//   next();
// }

import jwt from "jsonwebtoken";

export async function identifier(req, res, next) {
  let token;

  // Prefer Authorization header if present
  if (req.headers.authorization) {
    token = req.headers.authorization;      // "Bearer xxx"
  } else {
    token = req.cookies["Authorization"];   // "Bearer xxx"
  }

  if (!token) {
    return res
      .status(403)
      .json({ success: false, message: "Unauthorization" });
  }

  try {
    const userToken = token.split(" ")[1]; // after "Bearer"
    const jwtVerified = jwt.verify(userToken, process.env.TOKEN_SECRET);

    if (jwtVerified) {
      req.user = jwtVerified;  // has userId, email, verified, role
      return next();
    } else {
      throw new Error("error in the token");
    }
  } catch (error) {
    console.log(error);
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
}

export function isAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res
      .status(403)
      .json({ success: false, message: "Access denied. Admin only." });
  }
  next();
}
