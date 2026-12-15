## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comment[10,14|12,12|10,12]/* left-parenthesis[14,15] ident[15,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[21,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: SimpleBlock[14,21] value="("
      value: Ident[15,20] value="hover"
    rules: QualifiedRule[22,34] block[23,34]
      prelude: Ident[22,23] value="a"
      declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
@media not/**/(hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not/**/(hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media not/**/(hover){a{color:red}}
```
