function converter(){

    const arquivo =
    document.getElementById("file").files[0];

    if(!arquivo){
        alert("Selecione um arquivo .ez");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e){

        const conteudo = e.target.result;

        // Conversão simples (exemplo)
        const novo =
        "CRU_FORMAT\n" + conteudo;

        const blob =
        new Blob([novo],{
            type:"application/octet-stream"
        });

        const link =
        document.createElement("a");

        link.href =
        URL.createObjectURL(blob);

        link.download =
        arquivo.name.replace(".ez",".cru");

        link.click();
    };

    reader.readAsText(arquivo);
}
