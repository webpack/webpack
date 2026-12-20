## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] comma[21,22] left-parenthesis[22,23] ident[23,29] delim[29,30] delim[30,31] dimension[31,36|31,34|34,36]integer right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="media" name[1,6] block[37,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=480 integer name[18,20] value[15,18]
    prelude[2]: Comma[21,22] value=","
    prelude[3]: SimpleBlock[22,37] value="("
      value[0]: Ident[23,29] value="height"
      value[1]: Delim[29,30] value="<"
      value[2]: Delim[30,31] value="="
      value[3]: Dimension[31,36] name="px" value=100 integer name[34,36] value[31,34]
    rules: QualifiedRule[38,50] block[39,50]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width>=480px), (height<=100px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=480px),(height<=100px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (min-width:480px),(max-height:100px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (width>=480px),(height<=100px){a{color:red}}
```
