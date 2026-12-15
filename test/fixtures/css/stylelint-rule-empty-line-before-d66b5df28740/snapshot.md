## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="media" name[1,6] block[7,20]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[9,13] block[11,13]
      prelude[0]: Ident[9,10] value="b"
      prelude[1]: Whitespace[10,11] value=" "
    rules[1]: QualifiedRule[14,18] block[16,18]
      prelude[0]: Ident[14,15] value="a"
      prelude[1]: Whitespace[15,16] value=" "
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
@media { b {} a {} }
```
