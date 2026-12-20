## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] ident[16,19] comment[19,23|21,21|19,21]/* left-parenthesis[23,24] ident[24,29] delim[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="container" name[1,10] block[34,48]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="not"
    prelude[4]: SimpleBlock[23,34] value="("
      value[0]: Ident[24,29] value="width"
      value[1]: Delim[29,30] value=">"
      value[2]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@container card not/**/(width>1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card not/**/(width>1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@container card not/**/(width>1px){a{color:red}}
```
