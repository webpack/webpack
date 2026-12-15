## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] ident[30,35] delim[35,36] dimension[36,41|36,39|39,41]integer right-parenthesis[41,42] left-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="container" name[1,10] block[42,56]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,24] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Delim[17,18] value=">"
      value[2]: Dimension[18,23] name="px" value=400 integer name[21,23] value[18,21]
    prelude[2]: Whitespace[24,25] value=" "
    prelude[3]: Ident[25,28] value="and"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,42] value="("
      value[0]: Ident[30,35] value="width"
      value[1]: Delim[35,36] value=">"
      value[2]: Dimension[36,41] name="px" value=400 integer name[39,41] value[36,39]
    rules: QualifiedRule[43,55] block[44,55]
      prelude: Ident[43,44] value="a"
      declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
        value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
@container (width>400px) and (width>400px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container(width>400px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container (width>400px) and (width>400px){a{color:red}}
```
