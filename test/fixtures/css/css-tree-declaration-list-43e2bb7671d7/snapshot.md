## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,8] colon[8,9] whitespace[9,10] ident[10,14] semicolon[14,15] whitespace[15,16] at-keyword[16,22|17,22] whitespace[22,23] left-parenthesis[23,24] ident[24,35] colon[35,36] whitespace[36,37] ident[37,46] right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,55] colon[55,56] whitespace[56,57] ident[57,60] semicolon[60,61] whitespace[61,62] at-keyword[62,68|63,68] whitespace[68,69] left-parenthesis[69,70] ident[70,79] colon[79,80] whitespace[80,81] dimension[81,87|81,85|85,87]integer right-parenthesis[87,88] whitespace[88,89] left-curly-bracket[89,90] whitespace[90,91] ident[91,96] colon[96,97] whitespace[97,98] ident[98,103] semicolon[103,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] right-curly-bracket[107,108] whitespace[108,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules: QualifiedRule[0,110] block[1,110]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,14] name="color" name[3,8] value[10,14]
      value: Ident[10,14] value="blue"
    rules: AtRule[16,108] name="media" name[17,22] block[48,108]
      prelude[0]: Whitespace[22,23] value=" "
      prelude[1]: SimpleBlock[23,47] value="("
        value[0]: Ident[24,35] value="orientation"
        value[1]: Colon[35,36] value=":"
        value[2]: Whitespace[36,37] value=" "
        value[3]: Ident[37,46] value="landscape"
      prelude[2]: Whitespace[47,48] value=" "
      declarations: Declaration[50,60] name="color" name[50,55] value[57,60]
        value: Ident[57,60] value="red"
      rules: AtRule[62,106] name="media" name[63,68] block[89,106]
        prelude[0]: Whitespace[68,69] value=" "
        prelude[1]: SimpleBlock[69,88] value="("
          value[0]: Ident[70,79] value="min-width"
          value[1]: Colon[79,80] value=":"
          value[2]: Whitespace[80,81] value=" "
          value[3]: Dimension[81,87] name="px" value=1024 integer name[85,87] value[81,85]
        prelude[2]: Whitespace[88,89] value=" "
        declarations: Declaration[91,103] name="color" name[91,96] value[98,103]
          value: Ident[98,103] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  color: blue;
  @media (orientation: landscape) {
    color: red;
    @media (min-width: 1024px) {
      color: green;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;@media (orientation:landscape){color:red;@media (width>=1024px){color:green}}}
```

## prints {"mode":"copy"}: code

```
a{ color: blue; @media (orientation: landscape) { color: red; @media (min-width: 1024px) { color: green; } } }
```
