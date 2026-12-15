## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,22] semicolon[22,23] whitespace[23,24] delim[24,25] ident[25,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] ident[38,43] semicolon[43,44] whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="media" name[1,6] block[7,62]
    prelude: Whitespace[6,7] value=" "
    declarations: Declaration[9,22] name="color" name[9,14] value[16,22]
      value: Ident[16,22] value="orange"
    rules: QualifiedRule[24,60] block[29,60]
      prelude[0]: Delim[24,25] value="."
      prelude[1]: Ident[25,28] value="foo"
      prelude[2]: Whitespace[28,29] value=" "
      declarations[0]: Declaration[31,43] name="color" name[31,36] value[38,43]
        value: Ident[38,43] value="black"
      declarations[1]: Declaration[45,57] name="color" name[45,50] value[52,57]
        value: Ident[52,57] value="white"
```

## prints {"mode":"beautify"}: code

```
@media {
  color: orange;
  .foo {
    color: black;
    color: white;
  }
}

```

## prints {"mode":"minify"}: code

```
@media{color:orange;.foo{color:#fff}}
```

## prints {"mode":"copy"}: code

```
@media { color: orange; .foo { color: black; color: white; } }
```
