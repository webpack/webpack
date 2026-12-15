## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] comment[9,22|11,20|9,11]/* whitespace[22,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[7,32]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[26,30] block[28,30]
      prelude[0]: Ident[26,27] value="a"
      prelude[1]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  /* comment */

  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media { /* comment */

  a {}
}
```
