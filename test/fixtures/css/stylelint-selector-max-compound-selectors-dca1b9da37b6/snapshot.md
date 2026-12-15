## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    rules: QualifiedRule[12,25] block[14,25]
      prelude[0]: Ident[12,13] value="d"
      prelude[1]: Whitespace[13,14] value=" "
      declarations: Declaration[16,22] name="top" name[16,19] value[21,22]
        value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  d {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{top:0;d{top:0}}
```

## prints {"mode":"copy"}: code

```
a { top: 0; d { top: 0; }}
```
