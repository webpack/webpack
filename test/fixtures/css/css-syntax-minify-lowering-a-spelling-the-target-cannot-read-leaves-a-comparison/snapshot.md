## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] dimension[14,19|14,17|17,19]integer right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[20,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Dimension[14,19] name="px" value=480 integer name[17,19] value[14,17]
    rules: QualifiedRule[21,33] block[22,33]
      prelude: Ident[21,22] value="a"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width>480px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>480px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (width>480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (width>480px){a{color:red}}
```
