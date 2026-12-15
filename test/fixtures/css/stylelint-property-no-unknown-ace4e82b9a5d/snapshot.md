## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[5,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,26] name="corner-shape" name[7,19] value[21,26]
      value: Ident[21,26] value="bevel"
```

## prints {"mode":"beautify"}: code

```
.foo {
  corner-shape: bevel;
}

```

## prints {"mode":"minify"}: code

```
.foo{corner-shape:bevel}
```

## prints {"mode":"copy"}: code

```
.foo { corner-shape: bevel; }
```
