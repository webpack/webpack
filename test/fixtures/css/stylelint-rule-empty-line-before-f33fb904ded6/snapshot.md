## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] comment[9,18|11,16|9,11]/* whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[7,25]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[19,23] block[21,23]
      prelude[0]: Ident[19,20] value="a"
      prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  /* foo */
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media { /* foo */
a {} }
```
