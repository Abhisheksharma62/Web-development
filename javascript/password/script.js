   LOCAL_STORAGE_DATA_KEY();
    function clearform(){
    document.getElementById("websiteName").value="";
     document.getElementById("userName").value="";
      document.getElementById("password").value="";
       document.getElementById("cfPassword").value="";


       function savePassword(){
        const wn=document.getElementById("websiteName").value.trim();
         const un=document.getElementById("websiteName").value.trim();
          const ps=document.getElementById("websiteName").value;
           const cps=document.getElementById("websiteName");

           if(!wn || !un||!ps||!cps){
            alert("All feilds Required");
            return;
           }
           if(ps!==cps){
            alert("Password and Confirm Password Not match");
            return;
           }

           const newPacket={
id:Math.floor(Math.random()*100000),
            websiteName:wn,
            userName:un,
            password:ps,
            cfPassword:cps,
           };        
       }
}