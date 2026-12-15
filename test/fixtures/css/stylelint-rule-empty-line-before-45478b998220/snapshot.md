## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="media" name[1,6] block[7,16]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[11,15] block[13,15]
      prelude[0]: Ident[11,12] value="a"
      prelude[1]: Whitespace[12,13] value=" "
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
"@media {\r\n\ta {}}"
```
