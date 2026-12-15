## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[7,23]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[12,16] block[14,16]
      prelude[0]: Ident[12,13] value="b"
      prelude[1]: Whitespace[13,14] value=" "
    rules[1]: QualifiedRule[17,21] block[19,21]
      prelude[0]: Ident[17,18] value="a"
      prelude[1]: Whitespace[18,19] value=" "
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
"@media {\r\n  b {} a {} }"
```
