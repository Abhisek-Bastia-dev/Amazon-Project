/*const xhr = new XMLHttpRequest();

xhr.addEventListener('load',() => {
console.log(xhr.response);
});

xhr.open('GET','https://supersimplebackend.dev/images/apple.jpg');
xhr.send();
*/

const xhr = new XMLHttpRequest();
xhr.addEventListener('load',() => {
  console.log(xhr.response);
})
xhr.open('GET','https://supersimplebackend.dev/greeting')

xhr.send();

fetch('https://supersimplebackend.dev/greeting')
.then((response)=>{
  return response.text()
})
.then((text)=>{
  console.log(text)
})

async function hello(){
  const response = await fetch('https://supersimplebackend.dev/greeting');

  const text = await response.text();

  console.log(text);
}

hello();

async function namingFunction(){

const response = await fetch('https://supersimplebackend.dev/greeting',
  {
    method:'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify({
      name:'Abhisek Bastia'
    })
  }
)

const name = response.text();

console.log(name)
}

namingFunction();


async function getAmazon() {
        try {
          const response = await fetch('https://amazon.com');
          const text = await response.text();
          console.log(text);

        } catch (error) {
          console.log('CORS error. You request was blocked by the backend.');
        }
      }
      //getAmazon();

      async function greeting(){
        try{
        const response = await fetch('https://supersimplebackend.dev/greeting',
          {
            method:'POST',
            headers:{
              'Content-Type':'application/json'
            }
          }
        );
        console.log(response);
        console.log(response.status);

        // 400, 404, 500 is not caught as error in fetch it says that it gives response so it not catch in error.
        if(response.status === 400){
          throw response;
        }

        const text = await response.text();
      }catch(error){

        if(error.status === 400){
          console.log('Network error please try again later');
        }
        
      }
      }

      greeting();







