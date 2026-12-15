## tokenizes: tokens

```
length 427, sha256 0f1e42927eb14269
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,9] ident[9,19] colon[19,20] whitespace[20,21] ident[21,27] semicolon[27,28] whitespace[28,32] delim[32,33] ident[33,36] white
…
cket[37,38] whitespace[38,40] ident[40,50] colon[50,51] whitespace[51,52] ident[52,58] semicolon[58,59] whitespace[59,61] right-curly-bracket[61,62] whitespace[62,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
length 594, sha256 b0518a01acda678a
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[5,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declar
…
[1]: Ident[33,36] value="bar"
      prelude[2]: Whitespace[36,37] value=" "
      declarations: Declaration[40,58] name="font-style" name[40,50] value[52,58]
        value: Ident[52,58] value="italic"
```

## prints {"mode":"beautify"}: code

```
.foo {
  text-align: center;

  .bar {
    font-style: italic;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{text-align:center;.bar{font-style:italic}}
```

## prints {"mode":"copy"}: code

```
".foo {\r\n text-align: center;\r\n\r\n.bar {\r\nfont-style: italic;\r\n}\r\n}"
```
