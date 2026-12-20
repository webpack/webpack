## tokenizes: tokens

```
length 728309, sha256 ae25b6dd64a29e5c
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] whitespace[13,15] comment[15,26|17,24|15,17]/* whitespace[26,27] at-keyword[27,37|28,37] whitespace[37,38] ident[38,42] whites
…
ght-curly-bracket[71133,71134] whitespace[71134,71136] delim[71136,71137] ident[71137,71141] left-curly-bracket[71141,71142] right-curly-bracket[71142,71143] right-curly-bracket[71143,71144] end=71144
```

## parses: tree

```
length 1198938, sha256 ecb7c3cb463d07ca
Stylesheet[0,71144]
  rules: AtRule[0,71144] name="media" name[1,6] block[12,71144]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[27,79] name
…
   value: Ident[71130,71133] value="red"
    rules[4003]: QualifiedRule[71136,71143] block[71141,71143]
      prelude[0]: Delim[71136,71137] value="."
      prelude[1]: Ident[71137,71141] value="last"
```

## prints {"mode":"beautify"}: code

```
length 123262, sha256 ce03e26be3a370cd
@media print {
  /* first */
  @keyframes move {
    0% {
      top: 0;
    }

    30% {
      top: 50px;
    }
  }
  @media screen {
    .a {
      color: red;
    }

    .b {
      color: blue;
    
…
n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }

  .last {
  }
}

```

## prints {"mode":"minify"}: code

```
length 27010, sha256 6f7589e322843b08
@media print{@keyframes move{0%{top:0}30%{top:50px}}@media screen{.a{color:red}.b{color:blue}.c{color:green}}.n0,.n1,.n10,.n100,.n1000,.n1001,.n1002,.n1003,.n1004,.n1005,.n1006,.n1007,.n1008,.n1009,.n
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 155370, sha256 5a501632e31c4c26
@media print {
    /* first */
    @keyframes move {
        0% {
            top: 0;
        }

        30% {
            top: 50px;
        }
    }
    @media screen {
        .a {
            color
…
     color: red;
    }
    .n3996 {
        color: red;
    }
    .n3997 {
        color: red;
    }
    .n3998 {
        color: red;
    }
    .n3999 {
        color: red;
    }

    .last {
    }
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
length 123228, sha256 ec6e564e0c2308af
@media print {
  @keyframes move {
    0% {
      top: 0;
    }

    30% {
      top: 50px;
    }
  }
  @media screen {
    .a {
      color: red;
    }

    .b {
      color: blue;
    }
    .c {
   
…
n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }

  .last {
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
length 27010, sha256 6f7589e322843b08
@media print{@keyframes move{0%{top:0}30%{top:50px}}@media screen{.a{color:red}.b{color:blue}.c{color:green}}.n0,.n1,.n10,.n100,.n1000,.n1001,.n1002,.n1003,.n1004,.n1005,.n1006,.n1007,.n1008,.n1009,.n
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"copy"}: code

```
length 71144, sha256 e247fe9d01f0b363
@media print{

/* first */
@keyframes move { 0% { top:0; }

30% { top:50px; } }
@media screen { .a { color:red; }

.b { color:blue; }
/* in a row */

.c { color:green; } }
@supports (display:grid) { b
…
color:red} .n3990{color:red} .n3991{color:red} .n3992{color:red} .n3993{color:red} .n3994{color:red} .n3995{color:red} .n3996{color:red} .n3997{color:red} .n3998{color:red} .n3999{color:red}

.last{}}
```
