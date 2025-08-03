'use client';
  

export default function Home() {
  
  return (
    <div>
      

      <div>
        <h1 className='text-amber-500'>Login</h1>
        <form>
          <div className='grid gap-4'>
            <input type="email" placeholder="Email" />
            <input type="Password" placeholder="Password" />
            <button className='text-amber-500 bg-red-600' type="submit">Login</button>

          </div>
        </form>
      </div>
    </div>
    
  );
}
