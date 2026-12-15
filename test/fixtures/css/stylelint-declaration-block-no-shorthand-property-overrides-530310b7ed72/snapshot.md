## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,37] colon[37,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    rules: QualifiedRule[24,47] block[24,47]
      rules: QualifiedRule[26,46] block[28,46]
        prelude[0]: Ident[26,27] value="b"
        prelude[1]: Whitespace[27,28] value=" "
        declarations: Declaration[30,43] name="padding" name[30,37] value[39,43]
          value: Dimension[39,43] name="px" value=20 integer name[41,43] value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
   {
    b {
      padding: 20px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{padding-left:10px;{b{padding:20px}}}
```

## prints {"mode":"copy"}: code

```
a { padding-left: 10px; { b { padding: 20px; }}}
```
