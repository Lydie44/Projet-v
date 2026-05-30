<template>
    <div>
        <h1>Structure</h1>
        <h2>Ajouter une structure</h2>
        <form action="" class="form-container">
            
                <label for="">NomStructure</label>
                <input type="text" placeholder="nomstructure" required>
            
            
                <label for="">Poste</label>
                <input type="text" placeholder="poste" required>
            
            
                <label for="">NomEmploye</label>
                <input type="text" placeholder="employe" required>
            
            <button type="submit">Soumettre</button>
        </form>
        <p class="para">Liste des employe ajouter a une structure</p>
        <table>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Prenom</th>
                    <th>Email</th>
                    <th>telephone</th>
                   <th>PosteOccupé</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>John</td>
                    <td>Doe</td>
                    <td> ane@gmail.com</td>
                    <td>55878859</td>
                    <td>Marketting</td>
                </tr>
            </tbody>
            <tbody>
                <tr>
                    <td>Asso</td>
                    <td>Janne</td>
                    <td> jane@gmail.com</td>
                    <td>55878859</td>
                    <td>Designer</td>
                </tr>
            </tbody>
            
        </table>
        <h1>Nombre employe retenue</h1>
         

    </div>

    </template>
    <script setup>
    import { reactive } from 'vue';
    const structure = reactive({
        nomstructure: '',
        adressestructure: ''
    });
        function submitForm() {
            
            console.log('Structure ajoutée:', structure);
        }
    </script>
    <style scoped>
    h1{
        text-align: center;
        color: rgb(255, 0, 25)
    }
    h2{
        color: darkblue;
        text-align: center;
        
        width: 100%;
        border-radius: 2px;
        padding-left: 20px;
    }
    .form-container{
        max-width: 400px;
        margin: 20px auto;
        text-align: left;
        background: #ddd;
        border-radius: 7px;
        box-shadow: 0 0 20px rgb(52, 52, 53);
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
    button{
        border: none;
        border-radius: 20px;
        background-color: rgb(69, 8, 159);
        color: rgb(204, 204, 220) ;
        cursor: pointer;
        padding-bottom: 10px;
        margin: 8px 20px;
        margin-left: 200px;
    }
    
    table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
    }
    th, td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
    }
    th {
        background-color: #f2f2f2;
    }
</style>