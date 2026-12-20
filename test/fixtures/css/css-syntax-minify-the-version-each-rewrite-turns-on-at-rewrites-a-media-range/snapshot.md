## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[19,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
    rules: QualifiedRule[20,32] block[21,32]
      prelude: Ident[20,21] value="a"
      declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
        value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width>=1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 103"]}}: code

```
@media (min-width:1px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 104"]}}: code

```
@media (width>=1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (width>=1px){a{color:red}}
```
