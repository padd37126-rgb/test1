import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";


@Injectable({
  providedIn:'root'
})

export class HttpClientSrvice {
 constructor(private http: HttpClient){
 }
//撈取
 getapi(url:string) {
  return this.http.get(url);
 }

 //新增
 postapi(url:string, data: any) {
  return this.http.post(url, data);
 }

 //修改
 putapi(url:string,data: any){
  return this.http.put(url,data);
 }

 //刪除
 delapi(url:string){
  return this.http.delete(url);
 }
}
