## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,26] comment[26,62|28,60|26,28]/* whitespace[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,24] block[5,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: red;
}

/*# sourceMappingURL=file.css.map */

```

## prints {"mode":"minify"}: code

```
.foo{color:red}
```

## prints {"mode":"copy"}: code

```
.foo {
    color: red;
}

/*# sourceMappingURL=file.css.map */

```
