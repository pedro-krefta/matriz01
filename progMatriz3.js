let mat = []

for(let i = 0; i < 5; i++){
    mat[i] = []
    for(let j = 0; j < 5; j++){
        if(i % 2 === 0){
            mat[i][j] = 5
        }else{
            mat[i][j] = 3
        }
    }
}




function principal(){
    let mat2 = []
    let soma = 0
    
    for(let i = 0; i < 5; i++){
        mat2[i] = []
        for(let j = 0; j < 5; j++){
            if(i % 2 === 0){
                mat2[i][j] = 5
            }else{
                mat2[i][j] = 3
            }
        }
        soma += mat2[i]
    }
    
    console.table(mat)
    console.log('-------------------------------')
    console.table(mat2)
    console.log('-------------------------------')
    console.log(soma)
}




principal()