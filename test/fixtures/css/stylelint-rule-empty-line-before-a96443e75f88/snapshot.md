## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[7,25]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[11,15] block[13,15]
      prelude[0]: Ident[11,12] value="b"
      prelude[1]: Whitespace[12,13] value=" "
    rules[1]: QualifiedRule[18,22] block[20,22]
      prelude[0]: Ident[18,19] value="a"
      prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  b {
  }
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media {
  b {}
  a {}

}
```
