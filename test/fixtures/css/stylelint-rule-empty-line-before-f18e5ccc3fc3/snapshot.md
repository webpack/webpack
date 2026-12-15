## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] comment[9,22|11,20|9,11]/* whitespace[22,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[7,30]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[24,28] block[26,28]
      prelude[0]: Ident[24,25] value="a"
      prelude[1]: Whitespace[25,26] value=" "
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

a {} }
```
