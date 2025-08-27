
import './App.css'
import {createTheme,ThemeProvider} from "@mui/material/styles"
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';

import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar-dz";
import { useTranslation } from 'react-i18next';

moment.locale("en");

import { useEffect,useState } from 'react';

const theme = createTheme({
  typography: {
    fontFamily: 'IBM',
  }
})


function App() {

  const { t, i18n } = useTranslation();

  

  const [dateAndTime,setdateAndTime]=useState("");
  const [temp,setTemp]=useState({
    number:null,
    description:"",
    min:null,
    max:null,
    icon:null,
  });
  
  const [locale,setLocale]=useState("en");

  function handleLanguageClick(){
    if(locale == "en"){
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar-dz");
    }else{
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setdateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  }

  useEffect(()=>{
    i18n.changeLanguage("en");
  },[])
  
  useEffect(() => {
  const source = axios.CancelToken.source(); // good way to cancel requests
  setdateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  axios.get(
    "https://api.openweathermap.org/data/2.5/weather?lat=36.7538&lon=3.0588&appid=6f99b23257b7dd8681e1c805d8a5e6f3",
    { cancelToken: source.token }
  )
    .then(function (response) {
      const responseTemp=Math.round(response.data.main.temp - 273.15);
      const min=Math.round(response.data.main.temp_min - 273.15);
      const max=Math.round(response.data.main.temp_max - 273.15);
      const description=response.data.weather[0].description;
      const responseicon=response.data.weather[0].icon
      setTemp({number:responseTemp,description:description,min:min,max:max,icon:responseicon});
      
    })
    .catch(function (error) {
      if (axios.isCancel(error)) {
        console.log("Request canceled");
      } else {
        console.log("Error:", error.message);
      }
    });

    return () => {
      source.cancel("Component unmounted: canceling request");
    };
  }, []);
  return (
    <div className="App">
       <ThemeProvider theme={theme}>
        
        <Container maxWidth="md"  >
          <div style={{width:"100%",maxWidth:"570px",height:"89vh",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}} className='Content-container'>
             <div dir={locale=="en"?"ltr":"rtl"} style={{width:"100%",background:"rgb(28 52 91 / 36%",color:"white",padding:"10px",borderRadius:"15px",boxShadow:"0px 11px 1px rgba(0,0,0,0.05) "}}>
                <div>
                  {/** city and time */}
                  <div dir={locale=="en"?"ltr":"rtl"} style={{display:"flex" ,alignItems:"end",justifyContent:"start"}}>
                    <Typography style={{marginRight:"20px",fontWeight:"600"}} variant="h2" component="h2">
                      {t("Algiers")}
                    </Typography>
                    <Typography style={{marginRight:"20px"}}  variant="h5" component="h5">
                      {dateAndTime} 
                    </Typography>

                  </div>
                  <hr style={{width:"100%"}} />
                  {/** degree and description */}
                  <div style={{display:"flex",justifyContent:"space-around"}}>
                    <div>
                      <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                        <Typography style={{textAlign:"right"}}  variant="h1" component="h1">
                          {temp.number}
                        </Typography>
                        {/** todo : temp image */}
                        <img src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`} alt='weather icon' />
                      </div>
                      <Typography variant="h6" component="h6">
                          {t(temp.description)}
                      </Typography>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <h5>{t("min")}: {temp.min}</h5>
                        <h5 style={{margin:"0px 8px"}}> | </h5>
                        <h5>{t("max")}: {temp.max}</h5>
                      </div>
                    </div>
                    <CloudIcon sx={{ fontSize: { xs: 100, sm: 150, md: 200 } }} />
                  </div>
                </div>
             </div>
             <div dir={locale=="en"?"ltr":"rtl"} style={{marginTop:"20px",width:"100%",display:"flex",alignItems:"center",justifyContent:"end"}}>
              <Button onClick={handleLanguageClick}  style={{color:"white"}}   variant="text">{locale == "en"? "Arabic" : "إنجليزي"}</Button>
             </div>
              
          </div>
        </Container>

      </ThemeProvider>
    </div>
  )
}

export default App
