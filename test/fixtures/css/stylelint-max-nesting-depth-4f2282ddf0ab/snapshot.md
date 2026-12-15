## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] delim[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] delim[28,29] colon[29,30] ident[30,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,44] colon[44,45] whitespace[45,46] number[46,47]integer semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,53] block[6,53]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,52] block[16,52]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,15] value="hover"
        prelude[3]: Whitespace[15,16] value=" "
        rules: QualifiedRule[18,51] block[26,51]
          prelude[0]: Delim[18,19] value="&"
          prelude[1]: Colon[19,20] value=":"
          prelude[2]: Ident[20,25] value="focus"
          prelude[3]: Whitespace[25,26] value=" "
          rules: QualifiedRule[28,50] block[39,50]
            prelude[0]: Delim[28,29] value="&"
            prelude[1]: Colon[29,30] value=":"
            prelude[2]: Ident[30,38] value="otherone"
            prelude[3]: Whitespace[38,39] value=" "
            declarations: Declaration[41,47] name="top" name[41,44] value[46,47]
              value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:hover {
      &:focus {
        &:otherone {
          top: 0;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:hover{&:focus{&:otherone{top:0}}}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:hover { &:focus { &:otherone { top: 0; }}}}}
```
