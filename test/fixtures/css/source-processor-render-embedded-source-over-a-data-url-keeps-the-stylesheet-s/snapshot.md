## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,11] whitespace[11,12] colon[12,13] whitespace[13,14] ident[14,17] whitespace[17,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] delim[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,28] ident[28,38] whitespace[38,39] colon[39,40] whitespace[40,41] function[41,45|41,44] string[45,92|46,91] right-parenthesis[92,93] whitespace[93,94] semicolon[94,95] whitespace[95,96] right-curly-bracket[96,97] whitespace[97,98] delim[98,99] ident[99,100] whitespace[100,101] left-curly-bracket[101,102] whitespace[102,104] ident[104,109] whitespace[109,110] colon[110,111] whitespace[111,112] ident[112,116] whitespace[116,117] semicolon[117,118] whitespace[118,119] right-curly-bracket[119,120] whitespace[120,121] end=121
```

## parses: tree

```
Stylesheet[0,121]
  rules[0]: QualifiedRule[0,21] block[3,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[6,18] name="color" name[6,11] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[22,97] block[25,97]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    prelude[2]: Whitespace[24,25] value=" "
    declarations: Declaration[28,94] name="background" name[28,38] value[41,93]
      value: Function[41,93] name="url" name[41,44]
        value: String[45,92] value="data:image/svg+xml,<svg>    <rect/>    </svg>" value[46,91]
  rules[2]: QualifiedRule[98,120] block[101,120]
    prelude[0]: Delim[98,99] value="."
    prelude[1]: Ident[99,100] value="c"
    prelude[2]: Whitespace[100,101] value=" "
    declarations: Declaration[104,117] name="color" name[104,109] value[112,116]
      value: Ident[112,116] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  background: url("data:image/svg+xml,<svg>    <rect/>    </svg>");
}
.c {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{background:url("data:image/svg+xml,<svg>    <rect/>    </svg>")}.c{color:blue}
```

## prints {"mode":"minify","source":"s.css","content":".a {\n\tcolor : red ;\n}\n.b {\n\tbackground : url(\"data:image/svg+xml,<svg>    <rect/>    </svg>\") ;\n}\n.c {\n\tcolor : blue ;\n}\n"}: code

```
.a{color:red}.b{background:url("data:image/svg+xml,<svg>    <rect/>    </svg>")}.c{color:blue}
```

## prints {"mode":"copy"}: code

```
.a {
	color : red ;
}
.b {
	background : url("data:image/svg+xml,<svg>    <rect/>    </svg>") ;
}
.c {
	color : blue ;
}

```

## prints {"mode":"minify","map":true}: code

```
.a{color:red}.b{background:url("data:image/svg+xml,<svg>    <rect/>    </svg>")}.c{color:blue}
```

## prints {"mode":"minify","map":true}: map

```
1:0 .a{color:red} <- 1:0
1:13 .b{background:url("data:image/svg+xml,<svg>    <rect/>    </svg>")} <- 4:0
1:80 .c{color:blue} <- 7:0
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg/>"}},"map":true}: code

```
.a{color:red}.b{background:url(data:image/svg+xml,<svg/>)}.c{color:blue}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg/>"}},"map":true}: map

```
1:0 .a{color:red} <- 1:0
1:13 .b{background:url(data:image/svg+xml,<svg/>)} <- 4:0
1:58 .c{color:blue} <- 7:0
```
