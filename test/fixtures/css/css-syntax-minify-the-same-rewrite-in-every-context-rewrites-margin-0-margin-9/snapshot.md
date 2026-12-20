## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,14]integer semicolon[14,15] ident[15,34] colon[34,35] dimension[35,38|35,36|36,38]integer semicolon[38,39] ident[39,50] colon[50,51] dimension[51,54|51,52|52,54]integer right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,55] block[5,55]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,14] name="margin" name[6,12] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
      declarations[1]: Declaration[15,38] name="margin-inline-start" name[15,34] value[35,38]
        value: Dimension[35,38] name="px" value=2 integer name[36,38] value[35,36]
      declarations[2]: Declaration[39,54] name="margin-left" name[39,50] value[51,54]
        value: Dimension[51,54] name="px" value=3 integer name[52,54] value[51,52]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
.p{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
