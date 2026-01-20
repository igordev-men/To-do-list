$(document).ready(function(){
    // ADICIONAR TAREFA
    $('#addTask').on('click', function(){
        const texto = $('#taskInput').val().trim();
        if (texto === '') return(alert('Você não digitou nada!'));
        
        const newTask = `
            <li class="text-black bg-white flex justify-between gap-1 p-4 rounded hover:bg-gray-200 shadow-xl transition-colors">
                <p class="p-2">${texto}</p>
                <button type="button" class="bg-green-600 text-white p-2 rounded hover:bg-green-700 transition-colors">feito</button>
                <button type="button" class="bg-red-600 text-white p-2 rounded hover:bg-red-700 transition-colors">excluir</button>
            </li>
        `;

        $('#taskTable').append(newTask);
        $('#taskInput').val('');
    });

    // EXCLUIR TAREFA (com transição)
    $('#taskTable').on('click', '.bg-red-600', function(){
        const li = $(this).closest('li');

        li.removeClass('bg-white hover:bg-gray-200')
          .addClass('bg-red-500 text-white');

        setTimeout(function(){
            li.remove();
        }, 500);
    });
          

    $('#taskTable').on('click', '.bg-green-600', function(){
        const li = $(this).closest('li');
      
        li  .removeClass('bg-white hover:bg-gray-200')
            .addClass('bg-green-800 text-white');
       setTimeout(function(){
           li.removeClass('bg-green-800 text-white')
           .addClass('bg-green-50 text-gray-700 opacity-80')
           $('#doneTable').prepend(li);
           const totalConcluidas=$('#doneTable li').length;
           $('#doneCount').text(totalConcluidas);
        }, 500);
    });
});