import { House, Search, Bell, MessageCircle, User, Heart, Send, Settings, Pencil } from 'lucide-react';
import { Bookmark } from 'lucide-react';
import './App.css';

function App() {
  return(
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      minHeight: '100vh',
      backgroundColor: '#000',
    }}>
      <Sidebar/>
      <div style={{
        flex: 1,
        backgroundColor: '#121212'
      }}>
        <Stories/>
        <Post post/>
        <Post/>
      </div>
      <Rightbar/>
    </div>
  )
}

function Rightbar() {
  return(
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#000',
      width: '350px',
      minHeight: '100vh',
      padding: '20px',
      position: 'fixed',
      right: 0,
      top: 0,
      overflowY: 'auto'
    }}>
      <div style={{
        color: '#fff',
        backgroundColor: '#1a1a1a',
        borderRadius: '15px',
      }}>
        <img
          src="public/lau.jpg"
          alt="Profile"
          style={{
            height: "256px",
            width: "95%",
            margin: 8,
            objectFit: "cover",
            borderRadius: '10px',
        }}>
        </img>
        <p style={{
          paddingLeft: '10px',
          fontSize: '20px',
          fontWeight: 'bold',
        }}>@user.name</p>
        <p style={{
          paddingLeft: '10px',
          marginTop: '4px',
          fontSize: '16px',
          color: 'gray',
        }}>Username</p>
        <Button icon={<Pencil size={20}/>} text="Edit Profile"/>
      </div>
    </div>
  )
}


function Sidebar() {
  return(
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      backgroundColor: '#000',
      minHeight: '100vh',
      padding: '20px',
      position: 'fixed',
      // justifyContent: 'center',
    }}>
      <p style={{
        color: '#fff',
        fontSize: '20px',
        fontWeight: 'bold',
        
      }}>myInstagram</p>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        marginTop: '200px',
      }}>
        <Button icon={<House size={20}/>} text="Home"/>
        <Button icon={<Search size={20}/>} text="Search"/>
        <Button icon={<Bell size={20}/>} text="Notifications"/>
        <Button icon={<MessageCircle size={20}/>} text="Messages"/>
        <Button icon={<User size={20}/>} text="Profile"/>
      </div>

      <div style={{
        marginTop: 300
      }}>
        <Button icon={<Settings size={20}/>} text="Settings"/>
      </div>
    </div>
  )
}

function Stories() {
  return(
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      padding: '10px',
      // borderBottom: '1px solid lightgray',
      overflowX: 'scroll',
      marginLeft: '220px',
      marginTop: '20px',
    }}>
      <Story pp="public/vite.svg"/>
      <Story pp="src/assets/react.svg"/>
      <Story pp="public/vite.svg"/>
    </div>
  )
}

function Post() {
  return(
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      padding: '10px',
      overflowX: 'scroll',
      marginLeft: '220px',
      marginTop: '20px',
    }}>
      <div className="post-container">
        <div className='username' style={{display: 'flex'}}>
          <div style={{
            height: 32,
            width: 32,
            overflow: "hidden",
            borderRadius: 100,
            backgroundColor: "lightblue",
            margin: "10px",
            border: "0px solid purple"
          }}>
            <img
            src="public/vite.svg"
            alt="Profile"
            style={{
              height: "100%",
              width: "100%",
              objectFit: "cover",
            }}>
            </img>
          </div>
          <p style={{color: '#fff', fontWeight: 'bold'}}>username</p>
        </div>
        <div className='content' style={{
          height: 600,
          width: 340,
        }}>
          <img
          src="public/post.png"
          alt="Post"
          style={{
            height: 'auto',
            maxHeight: '500px',
            objectFit: 'cover',
            borderRadius: '10px'
          }}>
          </img>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '10px',
          }}>
            <Button icon={<Heart size={20}/>} text="Like"/>
            <Button icon={<MessageCircle size={20}/>} text="Comment"/>
            <Button icon={<Send size={20}/>} text="Share"/>
            <Button icon={<Bookmark size={20}/>} text="Save"/>
          </div>
        </div>
      </div>
    </div>
  )
}

function Button(props) {
  return(
    <button style={{
      borderRadius: '20px',
      color: "#fff",
      alignItems: 'center',
      display: 'flex',
      backgroundColor: '#000',
      border: 'none',
      padding: '15px',
      margin: '5px',
      fontWeight: '600',
      fontSize: '16px',
      cursor: 'pointer',
      gap: '10px',
    }}>{props.icon} {props.text}</button>
  )
}

function Story(props) {
  return(
    <div style={{
      height: 100,
      width: 100,
      overflow: "hidden",
      borderRadius: 100,
      backgroundColor: "lightblue",
      margin: "10px",
      border: "5px solid purple"
    }}>
      <img
      src={props.pp}
      alt="Profile"
      style={{
        height: "100%",
        width: "100%",
        objectFit: "cover",
      }}>
      </img>
    </div>
  )
}

export default App;