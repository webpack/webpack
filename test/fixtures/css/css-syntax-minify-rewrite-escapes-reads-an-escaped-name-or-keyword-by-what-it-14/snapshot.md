## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] ident[12,15] semicolon[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] ident[25,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="k"
    declarations[0]: Declaration[3,15] name="color" name[3,11] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[25,37] name="color" name[25,33] value[34,37]
      value: Ident[34,37] value="red"
    rules: QualifiedRule[16,25] block[18,25]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="n"
      declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
.k {
  co\6c or: red;
  .n {
    top: 0;
  }
  co\6c or: red;
}

```

## prints {"mode":"minify"}: code

```
.k{color:red;.n{top:0}color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.k{color:red;.n{top:0}color:red}
```

## prints {"mode":"copy"}: code

```
.k{co\6c or:red;.n{top:0}co\6c or:red}
```
