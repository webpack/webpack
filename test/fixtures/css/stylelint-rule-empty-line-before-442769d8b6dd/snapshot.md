## tokenizes: tokens

```
length 427, sha256 4be3b6d06a4cfb84
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,9] ident[9,19] colon[19,20] whitespace[20,21] ident[21,27] semicolon[27,28] whitespace[28,30] delim[30,31] ident[31,34] white
…
cket[35,36] whitespace[36,38] ident[38,48] colon[48,49] whitespace[49,50] ident[50,56] semicolon[56,57] whitespace[57,59] right-curly-bracket[59,60] whitespace[60,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
length 594, sha256 4de6804391c092eb
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[5,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declar
…
[1]: Ident[31,34] value="bar"
      prelude[2]: Whitespace[34,35] value=" "
      declarations: Declaration[38,56] name="font-style" name[38,48] value[50,56]
        value: Ident[50,56] value="italic"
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
".foo {\r\n text-align: center;\r\n.bar {\r\nfont-style: italic;\r\n}\r\n}"
```
