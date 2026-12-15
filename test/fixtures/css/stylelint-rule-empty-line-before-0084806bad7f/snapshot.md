## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,16] comment[16,29|18,27|16,18]/* whitespace[29,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[7,38]
    prelude: Whitespace[6,7] value=" "
    rules[0]: QualifiedRule[10,14] block[12,14]
      prelude[0]: Ident[10,11] value="a"
      prelude[1]: Whitespace[11,12] value=" "
    rules[1]: QualifiedRule[33,37] block[35,37]
      prelude[0]: Ident[33,34] value="b"
      prelude[1]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
  a {
  }
  /* comment */

  b {
  }
}

```

## prints {"mode":"copy"}: code

```
"@media {\r\na {}\r\n/* comment */\r\n\r\nb {}}"
```
