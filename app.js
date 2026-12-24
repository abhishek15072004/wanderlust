const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodoverride=require("method-override");
const ejsmate=require("ejs-mate");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
app.engine("ejs", ejsmate);


main()
  .then(()=>{
    console.log("connected to db");
  }) 
  .catch((err)=>{
    console.log(err);
  });
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.static(path.join(__dirname, "public")));

app.get('/',(req,res)=>{
    res.send("hello babu😘");
});

// index route
app.get("/listings",async(req,res)=>{
  let alllisting=await Listing.find();
  res.render("listings/index.ejs",{alllisting});
})

// new route
app.get("/listings/new",(req,res)=>{
  res.render("listings/new.ejs");
})

// show route
app.get("/listings/:id",async(req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  res.render("listings/show.ejs",{listing});
})

app.post("/listings", async(req,res)=>{
  let{title,description,image,price,country,location}=req.body;
  let newlisting= await Listing.create({
    title:title,
    description:description,
    price:price,
    image:image,
    country:country,
    location:location
  });
  res.redirect("/listings");
})
// edit route
app.get("/listings/:id/edit",async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  res.render("listings/edit.ejs",{listing});
})

app.put("/listings/:id",async(req,res)=>{
  let {id}=req.params;
 await Listing.findByIdAndUpdate(id,{...req.body.listing});
 res.redirect(`/listings/${id}`);
})
// delete route
app.delete("/listings/:id", async(req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
})



// app.get("/testListing",async (req,res)=>{
//   let samplelisting=new Listing({
//     title:"my new villa",
//     description:"By the Beach",
//     price:1200,
//     location:"calangute ,Goa",
//     country:"India"
//   })
//   await samplelisting.save();
//   console.log("sample was saved ");
//   res.send("sucessfull testing");
// });
app.listen(8080,()=>{
    console.log("server started at 8080");
});