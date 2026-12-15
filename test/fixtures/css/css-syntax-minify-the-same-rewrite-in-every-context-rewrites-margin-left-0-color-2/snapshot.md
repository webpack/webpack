## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,44] colon[44,45] ident[45,48] semicolon[48,49] ident[49,68] colon[68,69] dimension[69,72|69,70|70,72]integer semicolon[72,73] ident[73,80] colon[80,81] ident[81,86] right-curly-bracket[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: AtRule[0,88] name="media" name[1,6] block[21,88]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,87] block[24,87]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,38] name="margin-left" name[25,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
      declarations[1]: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
      declarations[2]: Declaration[49,72] name="margin-inline-start" name[49,68] value[69,72]
        value: Dimension[69,72] name="px" value=8 integer name[70,72] value[69,70]
      declarations[3]: Declaration[73,86] name="display" name[73,80] value[81,86]
        value: Ident[81,86] value="block"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
