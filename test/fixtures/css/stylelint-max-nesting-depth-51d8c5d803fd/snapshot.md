## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] delim[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] delim[28,29] colon[29,30] ident[30,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,48] colon[48,49] whitespace[49,50] number[50,51]integer semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,58] block[6,58]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,57] block[16,57]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Ident[10,15] value="hover"
        prelude[3]: Whitespace[15,16] value=" "
        rules: QualifiedRule[18,56] block[26,56]
          prelude[0]: Delim[18,19] value="&"
          prelude[1]: Colon[19,20] value=":"
          prelude[2]: Ident[20,25] value="focus"
          prelude[3]: Whitespace[25,26] value=" "
          rules: QualifiedRule[28,55] block[39,55]
            prelude[0]: Delim[28,29] value="&"
            prelude[1]: Colon[29,30] value=":"
            prelude[2]: Ident[30,38] value="otherone"
            prelude[3]: Whitespace[38,39] value=" "
            rules: QualifiedRule[41,54] block[43,54]
              prelude[0]: Ident[41,42] value="c"
              prelude[1]: Whitespace[42,43] value=" "
              declarations: Declaration[45,51] name="top" name[45,48] value[50,51]
                value: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &:hover {
      &:focus {
        &:otherone {
          c {
            top: 0;
          }
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&:hover{&:focus{&:otherone{c{top:0}}}}}}
```

## prints {"mode":"copy"}: code

```
a { b { &:hover { &:focus { &:otherone { c { top: 0; }}}}}}
```
