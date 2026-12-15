## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[7,22]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[10,14] block[12,14]
      prelude[0]: Ident[10,11] value="b"
      prelude[1]: Whitespace[11,12] value=" "
    rules[1]: QualifiedRule[16,20] block[18,20]
      prelude[0]: Ident[16,17] value="c"
      prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  b {
  }
  c {
  }
}

```

## prints {"mode":"copy"}: code

```
@media {
 b {}
 c {}
}
```
