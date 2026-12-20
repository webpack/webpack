## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[32,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Delim[25,26] value="="
      value[3]: Dimension[26,31] name="px" value=480 integer name[29,31] value[26,29]
    rules: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen and (width>=480px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen and (width>=480px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media screen and (min-width:480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen and (width>=480px){a{color:red}}
```
