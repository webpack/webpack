## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,8] left-curly-bracket[8,9] whitespace[9,13] ident[13,14] whitespace[14,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="media" name[1,6] block[8,20]
    prelude: Whitespace[6,8] value="\r\n"
    rules: QualifiedRule[13,18] block[16,18]
      prelude[0]: Ident[13,14] value="a"
      prelude[1]: Whitespace[14,16] value="\r\n"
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
"@media\r\n{\r\n\r\na\r\n{} }"
```
