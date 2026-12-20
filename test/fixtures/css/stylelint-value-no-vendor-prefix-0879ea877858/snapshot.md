## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,22] colon[22,23] whitespace[23,24] ident[24,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[5,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,38] name="image-rendering" name[7,22] value[24,38]
      value: Ident[24,38] value="-o-crisp-edges"
```

## prints {"mode":"beautify"}: code

```
.foo {
  image-rendering: -o-crisp-edges;
}

```

## prints {"mode":"minify"}: code

```
.foo{image-rendering:-o-crisp-edges}
```

## prints {"mode":"copy"}: code

```
.foo { image-rendering: -o-crisp-edges; }
```
