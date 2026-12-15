## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] function[15,26|15,25] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] delim[30,31] ident[31,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,41] colon[41,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="-moz-document" name[1,14] block[28,52]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Function[15,27] name="url-prefix" name[15,25]
    prelude[2]: Whitespace[27,28] value=" "
    rules: QualifiedRule[30,50] block[35,50]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,34] value="foo"
      prelude[2]: Whitespace[34,35] value=" "
      declarations: Declaration[37,47] name="colr" name[37,41] value[43,47]
        value: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
@-moz-document url-prefix() {
  .foo {
    colr: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@-moz-document url-prefix(){.foo{colr:blue}}
```

## prints {"mode":"copy"}: code

```
@-moz-document url-prefix() { .foo { colr: blue; } }
```
