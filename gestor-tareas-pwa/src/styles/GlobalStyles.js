import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{

    font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;

    background:linear-gradient(135deg,#0f172a,#1e293b);

    color:#f8fafc;

    min-height:100vh;

    -webkit-font-smoothing:antialiased;
}

#root{
    min-height:100vh;
}

button{

    font-family:inherit;

    cursor:pointer;

    transition:.25s;

    border:none;

}

button:hover{

    transform:translateY(-2px);

}

input,
textarea,
select{

    font-family:inherit;

    font-size:15px;

}

a{

    color:#38bdf8;

    text-decoration:none;

}

a:hover{

    color:#7dd3fc;

}

img{

    max-width:100%;

    display:block;

}

::-webkit-scrollbar{

    width:10px;

}

::-webkit-scrollbar-track{

    background:#0f172a;

}

::-webkit-scrollbar-thumb{

    background:#475569;

    border-radius:20px;

}

::-webkit-scrollbar-thumb:hover{

    background:#64748b;

}

.swal2-popup{

    border-radius:18px !important;

}

.swal2-confirm{

    background:#2563eb !important;

}

.swal2-cancel{

    background:#64748b !important;

}

`;

export default GlobalStyles;
