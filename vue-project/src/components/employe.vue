<template>
    <h1>Gestion des ressources humaines</h1>
    <div class="container">
        <h2>Ajout d'un employé</h2>
        <form action="api/employe" method="">
            <div class="pane">
                <label for="name">Nom </label>
                <input  type="text" placeholder="nom" required>
            
            
                <label for="name">Prenom</label>
                <input  type="text" placeholder="prenom" required>
            
            
                <label for="email">Email</label>
                <input  type="email" placeholder="email" required>
            
            
                <label for="adresse">telephone</label>
                <input  type="text" placeholder="tel" required>
            
            
                <label for="adresse">Adresse</label>
                <input  type="text" placeholder="adresse" required>
                <button  type="submit">Ajouter</button>
            </div>

            
        </form>
        
    </div>
    </template>
    <style scoped>
    .pane{
        background: white;
        box-shadow: 0 0 20px 5px rgba(156, 158, 158, 0.8);
        width: 100%;
        border-radius: 4%;
        height: 100%;
    }
    h1{
        text-align: center;
        color: rgb(255, 0, 25)
    }
    h2{
        color: darkblue;
        text-align: center;
       
    }
    .container{
        
        max-width: 400px;
        margin: 20px auto;
        text-align: left;

    }
    button{
        border-radius: 20px;
        margin: 8px 20px;
        margin-left: 42%;
        background-color: blue;
        color: aliceblue;
    }
    input{
        padding: 10px;
        width: 90%;
        border-radius: 20px;
        
    }
    label{
        margin-bottom: 5px;
        display: block;
    }
</style>
    <script setup>
   import { reactive } from 'vue';
   const employe = reactive({nom: '', prenom: '', adresse:'',email:'',date_naiss:''})
   function AjoutEmploye(){
    console.log('Ajoter employe:', employe)
   }
  
    
</script>