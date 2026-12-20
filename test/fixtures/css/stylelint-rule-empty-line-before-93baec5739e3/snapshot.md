## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] comment[16,29|18,27|16,18]/* whitespace[29,32] delim[32,33] ident[33,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,43] ident[43,50] colon[50,51] whitespace[51,52] ident[52,56] semicolon[56,57] whitespace[57,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="media" name[1,6] block[14,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules: QualifiedRule[32,61] block[37,61]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,36] value="foo"
      prelude[2]: Whitespace[36,37] value=" "
      declarations: Declaration[43,56] name="display" name[43,50] value[52,56]
        value: Ident[52,56] value="none"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  /* comment */
  .foo {
    display: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.foo{display:none}}
```

## prints {"mode":"copy"}: code

```
@media screen { /* comment */
  .foo {
    display: none;
  }
}
```
