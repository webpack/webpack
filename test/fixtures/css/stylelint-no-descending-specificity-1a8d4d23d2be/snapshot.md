## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] at-keyword[20,26|21,26] whitespace[26,27] ident[27,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,44] colon[44,45] whitespace[45,46] ident[46,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: AtRule[20,54] name="media" name[21,26] block[33,54]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Ident[27,32] value="print"
    prelude[2]: Whitespace[32,33] value=" "
    rules: QualifiedRule[35,52] block[37,52]
      prelude[0]: Ident[35,36] value="a"
      prelude[1]: Whitespace[36,37] value=" "
      declarations: Declaration[39,49] name="color" name[39,44] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
@media print {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
b a{color:red}@media print{a{color:red}}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } @media print { a { color: red; } }
```
