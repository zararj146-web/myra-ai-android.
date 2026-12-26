import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView,
  TextInput, StyleSheet, StatusBar
} from "react-native";

const C = {
  bg: "#10051F", panel: "#211039", panel2: "#30134D",
  purple: "#8B35F5", pink: "#F02DAA", white: "#FFF7FF",
  muted: "#C8B5D8", gold: "#FFC83D"
};

const copy = {
  en: {
    greeting: "Welcome to Myra AI",
    subtitle: "Talk • Connect • Make Friends",
    home: "Home", rooms: "Rooms", chat: "Chat", wallet: "Wallet", profile: "Profile",
    voice: "Voice Rooms", video: "Video Calls", gifts: "Gifts", vip: "VIP Club",
    popular: "Popular Rooms", join: "Join room", create: "Create a room",
    coins: "My Coins", recharge: "Recharge", language: "Language",
    login: "Continue with phone", phone: "Phone number", otp: "Send OTP",
    seats: "16 seats", online: "Online now", welcome: "Find your people. Share your voice."
  },
  ur: {
    greeting: "مائرا اے آئی میں خوش آمدید",
    subtitle: "بات کریں • جڑیں • دوست بنائیں",
    home: "ہوم", rooms: "رومز", chat: "چیٹ", wallet: "والٹ", profile: "پروفائل",
    voice: "وائس رومز", video: "ویڈیو کالز", gifts: "تحائف", vip: "وی آئی پی کلب",
    popular: "مشہور رومز", join: "روم میں شامل ہوں", create: "روم بنائیں",
    coins: "میرے کوائنز", recharge: "ریچارج", language: "زبان",
    login: "فون کے ساتھ جاری رکھیں", phone: "فون نمبر", otp: "او ٹی پی بھیجیں",
    seats: "16 نشستیں", online: "ابھی آن لائن", welcome: "اپنے دوست بنائیں اور اپنی آواز شیئر کریں۔"
  }
};

function Pill({ children, onPress, accent = false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.pill, accent && styles.accent]}>
    <Text style={styles.pillText}>{children}</Text>
  </TouchableOpacity>;
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("home");
  const [phone, setPhone] = useState("");
  const [roomName, setRoomName] = useState("");
  const [created, setCreated] = useState(false);
  const t = copy[lang];

  const Header = () => <View style={styles.header}>
    <View>
      <Text style={styles.brand}>Myra <Text style={{color:C.pink}}>AI</Text></Text>
      <Text style={styles.muted}>{t.subtitle}</Text>
    </View>
    <Pill onPress={() => setLang(lang === "en" ? "ur" : "en")}>{lang === "en" ? "اردو" : "English"}</Pill>
  </View>;

  const Home = () => <ScrollView showsVerticalScrollIndicator={false}>
    <View style={styles.hero}>
      <Text style={styles.heroIcon}>🎙️</Text>
      <Text style={styles.heroTitle}>{t.greeting}</Text>
      <Text style={styles.muted}>{t.welcome}</Text>
      <View style={styles.coin}><Text style={styles.coinText}>🪙 2,580</Text></View>
    </View>
    <View style={styles.grid}>
      {[[ "🎙️",t.voice,"rooms"],["📹",t.video,"video"],["💬",t.chat,"chat"],["🎁",t.gifts,"gifts"],["👑",t.vip,"vip"],["💎",t.coins,"wallet"]].map((x,i)=>
        <TouchableOpacity key={i} style={styles.tile} onPress={()=>setTab(x[2] === "video" ? "rooms" : x[2] === "gifts" || x[2] === "vip" ? "wallet" : x[2])}>
          <Text style={styles.tileIcon}>{x[0]}</Text><Text style={styles.tileText}>{x[1]}</Text>
        </TouchableOpacity>
      )}
    </View>
    <Text style={styles.section}>{t.popular}</Text>
    <View style={styles.room}>
      <Text style={styles.avatar}>🌸</Text>
      <View style={{flex:1}}><Text style={styles.roomTitle}>Fun Friends Room</Text><Text style={styles.muted}>12 people • {t.seats}</Text></View>
      <Pill accent onPress={()=>setTab("rooms")}>{t.join}</Pill>
    </View>
    <View style={styles.room}>
      <Text style={styles.avatar}>🎵</Text>
      <View style={{flex:1}}><Text style={styles.roomTitle}>Music & Chill</Text><Text style={styles.muted}>8 people • {t.seats}</Text></View>
      <Pill accent onPress={()=>setTab("rooms")}>{t.join}</Pill>
    </View>
  </ScrollView>;

  const Rooms = () => <ScrollView>
    <Text style={styles.section}>{t.voice}</Text>
    <View style={styles.roomScreen}>
      <Text style={{fontSize:48}}>🎙️</Text>
      <Text style={styles.heroTitle}>Fun Friends Room</Text>
      <Text style={styles.muted}>{t.seats} • Host: Ayesha</Text>
      <View style={styles.seatGrid}>{Array.from({length:16},(_,i)=>
        <View key={i} style={styles.seat}><Text style={{fontSize:22}}>{i<6 ? ["👩🏻","👨🏽","👩🏾","🧑🏻","👨🏻","👩🏼"][i] : "＋"}</Text><Text style={styles.seatNo}>{i+1}</Text></View>
      )}</View>
      <Pill accent onPress={()=>{}}>{t.join}</Pill>
    </View>
    <Text style={styles.section}>{t.create}</Text>
    <TextInput value={roomName} onChangeText={setRoomName} placeholder="Room name / روم کا نام" placeholderTextColor={C.muted} style={styles.input}/>
    <Pill accent onPress={()=>setCreated(!!roomName.trim())}>{t.create}</Pill>
    {created && <Text style={styles.success}>Room draft created: {roomName}</Text>}
    <Text style={styles.note}>Room creation shown as a prototype. Live audio requires a voice service and backend.</Text>
  </ScrollView>;

  const Chat = () => <View>
    <Text style={styles.section}>{t.chat}</Text>
    {["Ayesha","Sara","Ali"].map((n,i)=><View key={n} style={styles.room}><Text style={styles.avatar}>{["🌷","🌼","🌙"][i]}</Text><View style={{flex:1}}><Text style={styles.roomTitle}>{n}</Text><Text style={styles.muted}>Tap to open conversation</Text></View><Text style={styles.online}>●</Text></View>)}
    <Text style={styles.note}>Messaging is a visual prototype; messages need a secure chat backend.</Text>
  </View>;

  const Wallet = () => <View>
    <Text style={styles.section}>{t.coins}</Text>
    <View style={styles.hero}><Text style={styles.heroIcon}>🪙</Text><Text style={styles.heroTitle}>2,580 Coins</Text><Text style={styles.muted}>Recharge packages (sample display)</Text></View>
    {[["500 coins","Rs. 500"],["1,000 coins","Rs. 1,000"],["2,000 coins","Rs. 2,000"],["5,000 coins","Rs. 5,000"]].map((p)=><View key={p[0]} style={styles.room}><Text style={styles.roomTitle}>{p[0]}</Text><View style={{flex:1}}/><Pill accent>{p[1]}</Pill></View>)}
    <Text style={styles.note}>Prices and payments are placeholders. JazzCash/Easypaisa/bank payments need merchant approval and secure server verification.</Text>
    <Text style={styles.section}>VIP Club</Text>
    {[["7 days","Rs. 500"],["30 days","Rs. 1,000"],["90 days","Rs. 5,000"],["365 days","Rs. 25,000"]].map(p=><View key={p[0]} style={styles.room}><Text style={styles.roomTitle}>{p[0]} VIP</Text><View style={{flex:1}}/><Text style={styles.gold}>{p[1]}</Text></View>)}
  </View>;

  const Profile = () => <View>
    <View style={styles.hero}><Text style={styles.heroIcon}>👤</Text><Text style={styles.heroTitle}>Myra AI Member</Text><Text style={styles.muted}>Complete your profile after sign-in</Text></View>
    <Text style={styles.section}>{t.login}</Text>
    <TextInput value={phone} onChangeText={setPhone} placeholder={t.phone} placeholderTextColor={C.muted} keyboardType="phone-pad" style={styles.input}/>
    <Pill accent onPress={()=>{}}>{t.otp}</Pill>
    <Text style={styles.note}>OTP login is not connected yet. Add an authentication provider before releasing the app.</Text>
    <Text style={styles.section}>Admin / منتظم</Text>
    <Text style={styles.muted}>User moderation • Gift ledger • Withdrawals • VIP plans • Reports</Text>
  </View>;

  const content = tab==="home" ? <Home/> : tab==="rooms" ? <Rooms/> : tab==="chat" ? <Chat/> : tab==="wallet" ? <Wallet/> : <Profile/>;
  const labels = [["home",t.home,"⌂"],["rooms",t.rooms,"🎙"],["chat",t.chat,"💬"],["wallet",t.wallet,"💎"],["profile",t.profile,"☺"]];
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    <Header/>
    <View style={styles.content}>{content}</View>
    <View style={styles.nav}>{labels.map(([id,label,icon])=><TouchableOpacity key={id} onPress={()=>setTab(id)} style={styles.navItem}>
      <Text style={{fontSize:19}}>{icon}</Text><Text style={[styles.navText,tab===id&&{color:C.pink}]}>{label}</Text>
    </TouchableOpacity>)}</View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg,paddingTop:8},
  header:{paddingHorizontal:18,paddingVertical:12,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  brand:{fontSize:27,fontWeight:"900",color:C.white},
  muted:{color:C.muted,fontSize:12,marginTop:3},
  content:{flex:1,paddingHorizontal:16,paddingTop:8},
  hero:{backgroundColor:C.panel2,borderRadius:22,padding:20,alignItems:"center",marginBottom:18,borderWidth:1,borderColor:"#8D38D8"},
  heroIcon:{fontSize:48,marginBottom:6},
  heroTitle:{fontSize:21,fontWeight:"800",color:C.white,marginBottom:5},
  coin:{marginTop:14,backgroundColor:C.bg,paddingHorizontal:18,paddingVertical:9,borderRadius:20},
  coinText:{color:C.gold,fontWeight:"800"},
  grid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},
  tile:{width:"31.5%",backgroundColor:C.panel,borderRadius:16,padding:13,alignItems:"center",marginBottom:10,borderWidth:1,borderColor:"#512477"},
  tileIcon:{fontSize:27,marginBottom:7},
  tileText:{color:C.white,fontSize:12,fontWeight:"700",textAlign:"center"},
  section:{color:C.white,fontSize:18,fontWeight:"800",marginTop:12,marginBottom:12},
  room:{backgroundColor:C.panel,borderRadius:15,padding:12,flexDirection:"row",alignItems:"center",marginBottom:10,borderWidth:1,borderColor:"#482064"},
  avatar:{fontSize:30,marginRight:12},
  roomTitle:{color:C.white,fontWeight:"800",fontSize:14},
  pill:{backgroundColor:C.panel2,paddingHorizontal:14,paddingVertical:9,borderRadius:20,borderWidth:1,borderColor:"#8540C5"},
  accent:{backgroundColor:C.pink,borderColor:C.pink},
  pillText:{color:C.white,fontWeight:"800",fontSize:12},
  nav:{flexDirection:"row",justifyContent:"space-around",paddingVertical:10,backgroundColor:"#1B0B2B",borderTopWidth:1,borderTopColor:"#482064"},
  navItem:{alignItems:"center",minWidth:55},
  navText:{color:C.muted,fontSize:10,marginTop:3,fontWeight:"700"},
  roomScreen:{backgroundColor:C.panel,borderRadius:20,padding:16,alignItems:"center",borderWidth:1,borderColor:"#6F2CA8"},
  seatGrid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"center",marginVertical:18},
  seat:{width:"22%",aspectRatio:1,backgroundColor:C.panel2,borderRadius:40,margin:"1%",alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"#8D38D8"},
  seatNo:{color:C.muted,fontSize:10},
  input:{backgroundColor:C.panel,color:C.white,borderRadius:14,padding:14,marginBottom:12,borderWidth:1,borderColor:"#69319A"},
  success:{color:"#71E6A2",marginTop:10,fontWeight:"700"},
  note:{color:C.muted,fontSize:11,lineHeight:17,marginTop:12,marginBottom:12},
  online:{color:"#50E39A",fontSize:16},
  gold:{color:C.gold,fontWeight:"800"}
});
