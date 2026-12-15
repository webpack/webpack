## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] number[25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,29] name="media" name[5,10] block[18,29]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,17] value="screen"
      prelude[2]: Whitespace[17,18] value=" "
      declarations: Declaration[20,26] name="top" name[20,23] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  @media screen {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media screen{top:0}}
```

## prints {"mode":"copy"}: code

```
a { @media screen { top: 0; } }
```
