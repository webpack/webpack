## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,20] ident[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[7,25]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[12,16] block[14,16]
      prelude[0]: Ident[12,13] value="a"
      prelude[1]: Whitespace[13,14] value=" "
    rules[1]: QualifiedRule[20,23] block[21,23]
      prelude: Ident[20,21] value="b"
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }

  b {
  }
}

```

## prints {"mode":"copy"}: code

```
@media {

  a {}

  b{}
}
```
