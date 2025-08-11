var regExp=/ /;
function countryChange()
{
    var countryName=document.getElementById("1stCountry").value
    var flag=document.getElementById("flag")
    var txtMobile=document.getElementById("txtmobile")
    if(countryName=="India")
    {
        flag.src="../public/images/ind.png"
        txtMobile.placeholder="+91 and 10 Digit"
        regExp=/^\+91[6-9]\d{9}$/;


    }
    else if(countryName=="Us")
    {
        flag.src="../public/images/us.png"
        txtMobile.placeholder="+1-212-555-1234 "
        regExp = /^\+\d{1,3}-\d{3}-\d{3}-\d{4}$/;

    }
     else if(countryName=="Uk")
    {
        flag.src="../public/images/uk.webp"
       txtMobile.placeholder= "+44 20 7946 0958"
       regExp = /^\+\d{1,3}\s\d{2}\s\d{4}\s\d{4}$/;

    }
     else if(countryName=="America")
    {
        flag.src="../public/images/america.png"
        txtMobile.placeholder="+1 415-555-2671"
        regExp = /^\+\d{1,3}\s\d{3}-\d{3}-\d{4}$/;

    }
    else if(countryName=="Austria")
    {
        flag.src="../public/images/Austria.png"
         txtMobile.placeholder="+43 664 1234567"
         regExp = /^\+\d{1,3}\s\d{3}\s\d{6,7}$/;

    }
    else if(countryName=="BangleshDesh")
    {
        flag.src="../public/images/Bangladesh.png"
         txtMobile.placeholder=" +880 1712345678"
         regExp = /^\+\d{1,3}\s\d{10}$/;


    }
     else if(countryName=="Canada")
    {
        flag.src="../public/images/Canada.png"
         txtMobile.placeholder="+1 416-555-1234"
         regExp = /^\+\d{1,3}\s\d{3}-\d{3}-\d{4}$/;

    }
    else if(countryName=="Japan")
    {
        flag.src="../public/images/Japan.png"
         txtMobile.placeholder="+81 90-1234-5678"
         regExp = /^\+\d{1,3}\s\d{2}-\d{4}-\d{4}$/;

    }
    else if(countryName=="NewZealand")
    {
        flag.src="../public/images/New Zealand.jpeg"
        txtMobile.placeholder="+64 21-123-4567"
        regExp = /^\+\d{1,3}\s\d{2}-\d{3}-\d{4}$/;

    }
    else if(countryName=="China")
    {
        flag.src="../public/images/China.png"
         txtMobile.placeholder="+86 13812345678"
         regExp = /^\+\d{1,3}\s\d{11}$/;


    }
}
function registerClick()
{
    var mobile=document.getElementById("txtmobile").value
    var mblerror=document.getElementById("mblerror")
    if(mobile.match(regExp))
    {
        document.write('<p style="color: green; font-size: 28px; font-weight: bold;">Register Successfully...</p>');

       
    }
    else{
       mblerror.innerHTML = `Invalid Mobile - ${document.getElementById("txtmobile").placeholder}`;

        mblerror.style.color = "red";
    }


}