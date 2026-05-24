
import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const observer = useRef(null)

  const fetchUsers = async () => {
    try {
      setLoading(true)
      let result = await fetch(`https://jsonplaceholder.typicode.com/users`);
      let data = await result.json()

      const newData = data.map((user) => {
        return {
          ...user,
          id: `${user.id}-${page}`
        }
      })

      setUsers((prev) => [...prev, ...newData])


    } catch (error) {
      console.error("Error fetching users:", error);
    }
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [page]);


  const lastElementRef = useCallback((node) => {
    if (loading) return;

    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage((prev) => prev + 1)
      }
    });

    if (node) {
      observer.current.observe(node)
    }


  }, [loading])


  return (
    <div style={{
      maxWidth: "500px",
      margin: "0 auto",
      padding: "20px",
      fontFamily: "sans-serif",
    }}>

      <h1>Infinte scroll</h1>

      {users.map((user, index) => {
        const isLastElement = index === users.length - 1;
        return <div key={user.id}
          ref={isLastElement ? lastElementRef : null}
          style={{
            padding: "16px",
            marginBottom: "12px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}>
          <span>{user.name}</span>
          <p>{user.email}</p>
        </div>
      })}
      {loading && <p>Loading more users...</p>}
    </div>
  )
}


export default App;
