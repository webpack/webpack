## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,41] colon[41,42] whitespace[42,43] dimension[43,47|43,45|45,47]integer semicolon[47,48] whitespace[48,49] ident[49,56] colon[56,57] whitespace[57,58] dimension[58,62|58,60|60,62]integer semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    rules: QualifiedRule[24,66] block[24,66]
      rules: QualifiedRule[26,65] block[28,65]
        prelude[0]: Ident[26,27] value="b"
        prelude[1]: Whitespace[27,28] value=" "
        declarations[0]: Declaration[30,47] name="padding-top" name[30,41] value[43,47]
          value: Dimension[43,47] name="px" value=10 integer name[45,47] value[43,45]
        declarations[1]: Declaration[49,62] name="padding" name[49,56] value[58,62]
          value: Dimension[58,62] name="px" value=20 integer name[60,62] value[58,60]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
   {
    b {
      padding-top: 10px;
      padding: 20px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{padding-left:10px;{b{padding-top:10px;padding:20px}}}
```

## prints {"mode":"copy"}: code

```
a { padding-left: 10px; { b { padding-top: 10px; padding: 20px; }}}
```
