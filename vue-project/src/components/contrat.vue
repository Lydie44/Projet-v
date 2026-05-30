<template>
    <h2>Demande Contrat</h2>
    <p class="para">La demande de contract exige un accord d'approbation</p>
    
    <div class="form-container">
        <form action="api/contrat" method="">
            
                <label for="name">Nom employe</label>
                <input type="text" placeholder="nomemploye" required>
            
            
                <label for="">TypeContrat</label>
                <select name="">
                    <option value="0">CDD</option>
                    <option value="1">CDI</option>
                </select>
            
            
                <label for="">DateContrat</label>
                <input type="DateTime" placeholder="datecontrat" required>
                <button type="submit">Soumettre</button>
            

        </form>
    </div>

    </template>

    <script setup>
    import { reactive } from 'vue';
    const contrat = reactive({
        nomemploye: '',
        typecontrat: '',
        datecontrat: ''
    });

</script>
    <style scoped>
    h2{
        text-align: center;
        font-size: 20px;
        color: rgb(245, 12, 12);
    }
    .form-container{
       
        background: white;
        box-shadow: 0 0 20px 5px rgba(156, 158, 158, 0.8);
        border-radius: 7px;
    }
    input{
        padding: 10px;
        width: 90%;
        border-radius: 20px;
    }
    select{
         width: 90%;
         padding: 10px;
         border-radius: 20px;
    }
        label{
            margin-bottom: 5px;
            display: block;
            margin-left: 20px;
        }
    button{
        cursor: pointer;
        background: blue;
        color: #f1eded;
        margin: 20px 30px;
        border-radius: 20px;
        margin-left: 40%;

    }
    .para{
        text-align: center;
        color: rgb(39, 12, 96);

    }
    
</style>