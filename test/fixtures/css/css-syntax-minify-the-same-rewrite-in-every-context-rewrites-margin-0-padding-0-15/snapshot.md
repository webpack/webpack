## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer dimension[18,23|18,21|21,23]integer semicolon[23,24] ident[24,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,50] block[5,50]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,23] name="margin" name[6,12] value[13,23]
        value[0]: Number[13,14] value=0 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Number[15,16] value=0 integer value[15,16]
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=0 integer value[17,18]
        value[5]: Dimension[18,23] name="px" value=-15 integer name[21,23] value[18,21]
      declarations[1]: Declaration[24,33] name="padding" name[24,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[2]: Declaration[34,49] name="list-style" name[34,44] value[45,49]
        value: Ident[45,49] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
