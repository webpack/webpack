## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] comment[9,22|11,20|9,11]/* whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[7,29]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[23,27] block[25,27]
      prelude[0]: Ident[23,24] value="a"
      prelude[1]: Whitespace[24,25] value=" "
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
