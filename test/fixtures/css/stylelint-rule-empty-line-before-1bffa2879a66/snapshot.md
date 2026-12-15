## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[7,21]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[9,13] block[11,13]
      prelude[0]: Ident[9,10] value="a"
      prelude[1]: Whitespace[10,11] value=" "
    rules[1]: QualifiedRule[15,19] block[17,19]
      prelude[0]: Ident[15,16] value="b"
      prelude[1]: Whitespace[16,17] value=" "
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

b {} }
```
