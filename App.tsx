import { View, Text, Image, ScrollView } from 'react-native'

export default function App() {
  return (
    <ScrollView>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image style={{ width: 120, height: 120, borderRadius: 60, margin: 20 }} source={{ uri: "https://www.ครู.com/prasert.jpg" }} />

        <View>
          <Text style={{ fontSize: 19, fontWeight: "600" }}>Natthaphat Yomkhuwiang</Text>
          <Text><Text style={{ fontWeight: "900" }}>199 </Text>posts <Text style={{ fontWeight: "900" }}>1199 </Text>followers <Text style={{ fontWeight: "900" }}>99 </Text><Text>followings</Text></Text>
          <Text style={{fontWeight: "600"}}>ดร.ประเสริฐ กลิ่นชู</Text>
          <Text style={{fontWeight: "600"}}>#สุดหล่ออีเทค</Text>
        </View>

      </View>

      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 15 }}>

        <View>
          <Image source={require("./assets/Golf.jpg")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> golf🏌⛳️ </Text>
        </View>

        <View>
          <Image source={require("./assets/sea.jpg")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> sea🌊 </Text>
        </View>

        <View>
          <Image source={require("./assets/mountain.jpg")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> mountain⛰️ </Text>
        </View>

        <View>
          <Image source={require("./assets/pool.jpeg")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> pool🎱 </Text>
        </View>

        <View>
          <Image source={require("./assets/car.avif")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> car🚗 </Text>
        </View>

        <View>
          <Image source={require("./assets/best.jpeg")} style={{ width: 90, height: 90, borderRadius: 50, borderWidth: 3, margin: 10, borderColor: "#CC00FF" }} />
          <Text style={{ textAlign: "center" }}> เพื่อนฝูง💯🖤 </Text>
        </View>

      </ScrollView>

      <View style={{flexDirection:"row", flexWrap:"wrap", gap: 5, marginTop: 20}}>
        <Image source={require("./assets/lukp.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp2.jpg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp3.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp4.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp5.jpg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp6.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp7.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp8.jpeg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp9.jpg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp10.jpg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp11.jpg")} style={{width:"32%", height:200}} />
        <Image source={require("./assets/lukp12.jpg")} style={{width:"32%", height:200}} />
      </View>

    </ScrollView>
  )
}     