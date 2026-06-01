import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientSrvice } from './@services/http-client.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'test5';
  locationsData!:any;
  locationArray:Array<any> = [];
  locationWeather:any;
  element:any;
  nameChoose:any;
  elementName:any;

  constructor(private HttpClientSrvice: HttpClientSrvice){}

  ngOnInit(): void{
    this.HttpClientSrvice.getapi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-A32C0946-25E5-4909-A404-D89DC53C62C2')
    //訂閱(subscribe) 是用來接收非同步資料的方法，當資料準備好時會執行裡面的程式碼
    //這裡的res是接收到資料，可以在這裡進行處理，例如印出來
    .subscribe((res:any)=>{
      console.log(res.records);

      this.locationsData = res.records.Locations[0];
      console.log(this.locationsData);
      this.locationArray = this.locationsData.Location;
      console.log(this.locationArray);
      // this.locationWeather = ;
      // console.log(this.locationWeather)
      // for (let user of res.data.data){
      //   console.log(user.location.city)
      // }

    });
  }

  weather(location: any){
    this.locationWeather = location.WeatherElement;
    console.log(location);
    this.nameChoose = location.LocationName;
    this.element = null;
     this.elementName = '';
  }

  item(weather: any){
    this.element = weather;
    console.log(this.element);
    this.elementName = weather.ElementName;

  }

  }

