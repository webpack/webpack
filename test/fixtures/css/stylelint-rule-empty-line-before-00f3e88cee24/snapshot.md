## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[7,21]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[12,16] block[14,16]
      prelude[0]: Ident[12,13] value="a"
      prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
"@media {\r\n  a {}\r\n\r\n}"
```
