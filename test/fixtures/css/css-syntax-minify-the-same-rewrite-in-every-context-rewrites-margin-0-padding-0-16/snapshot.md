## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,40] colon[40,41] ident[41,45] semicolon[45,46] ident[46,57] colon[57,58] dimension[58,63|58,61|61,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,64] block[10,64]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,19] name="margin" name[11,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
      declarations[1]: Declaration[20,29] name="padding" name[20,27] value[28,29]
        value: Number[28,29] value=0 integer value[28,29]
      declarations[2]: Declaration[30,45] name="list-style" name[30,40] value[41,45]
        value: Ident[41,45] value="none"
      declarations[3]: Declaration[46,63] name="margin-left" name[46,57] value[58,63]
        value: Dimension[58,63] name="px" value=-15 integer name[61,63] value[58,61]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
