## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] delim[17,18] delim[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="container" name[1,10] block[25,39]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,25] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Delim[17,18] value=">"
      value[2]: Delim[18,19] value="="
      value[3]: Dimension[19,24] name="px" value=480 integer name[22,24] value[19,22]
    rules: QualifiedRule[26,38] block[27,38]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@container (width>=480px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container(width>=480px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@container(width>=480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container (width>=480px){a{color:red}}
```
