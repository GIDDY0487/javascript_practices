document.title = "familiarizingMySelfWithJs";

    const arrayList = [];

    function onclickMethod() {
        const input_Element = document.getElementById("input_html");
        const input_Value = input_Element.value;
        input_Element.value = "";
        arrayList.push(input_Value)
        const display_html = document.getElementById("display_html").innerHTML = arrayList;
        display_html_Element =`<p>${display_html}</p>`;
        console.log (display_html_Element);
}

    

