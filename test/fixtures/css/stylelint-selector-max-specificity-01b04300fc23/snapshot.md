## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,13|8,13] whitespace[13,14] left-parenthesis[14,15] delim[15,16] ident[16,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] delim[23,24] ident[24,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[5,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: AtRule[7,32] name="scope" name[8,13] block[21,32]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: SimpleBlock[14,20] value="("
        value[0]: Delim[15,16] value="."
        value[1]: Ident[16,19] value="bar"
      prelude[2]: Whitespace[20,21] value=" "
      rules: QualifiedRule[23,30] block[28,30]
        prelude[0]: Delim[23,24] value="."
        prelude[1]: Ident[24,27] value="baz"
        prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  @scope (.bar) {
    .baz {
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{@scope(.bar){}}
```

## prints {"mode":"copy"}: code

```
.foo { @scope (.bar) { .baz {} } }
```
