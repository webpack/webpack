## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,24] ident[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[7,30]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[14,18] block[16,18]
      prelude[0]: Ident[14,15] value="a"
      prelude[1]: Whitespace[15,16] value=" "
    rules[1]: QualifiedRule[24,27] block[25,27]
      prelude: Ident[24,25] value="b"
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
"@media {\r\n\r\n  a {}\r\n\r\n  b{}\r\n}"
```
