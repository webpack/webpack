## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] comment[17,21|19,19|17,19]/* left-parenthesis[21,22] ident[22,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[28,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: SimpleBlock[21,28] value="("
      value: Ident[22,27] value="hover"
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen and/**/(hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen and/**/(hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen and/**/(hover){a{color:red}}
```
