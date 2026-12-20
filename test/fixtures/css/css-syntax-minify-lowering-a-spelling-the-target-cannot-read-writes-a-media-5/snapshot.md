## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[21,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value="<"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=480 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,34] block[23,34]
      prelude: Ident[22,23] value="a"
      declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width<=480px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width<=480px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (max-width:480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (width<=480px){a{color:red}}
```
