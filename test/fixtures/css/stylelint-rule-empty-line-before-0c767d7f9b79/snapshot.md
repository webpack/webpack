## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[7,21]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[10,14] block[12,14]
      prelude[0]: Ident[10,11] value="a"
      prelude[1]: Whitespace[11,12] value=" "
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
