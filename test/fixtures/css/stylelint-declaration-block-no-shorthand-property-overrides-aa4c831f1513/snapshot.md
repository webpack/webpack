## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,33] semicolon[33,34] whitespace[34,35] ident[35,47] colon[47,48] whitespace[48,49] ident[49,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,33] name="font-variant-caps" name[4,21] value[23,33]
      value: Ident[23,33] value="small-caps"
    declarations[1]: Declaration[35,55] name="font-variant" name[35,47] value[49,55]
      value: Ident[49,55] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant-caps: small-caps;
  font-variant: normal;
}

```

## prints {"mode":"minify"}: code

```
a{font-variant-caps:small-caps;font-variant:normal}
```

## prints {"mode":"copy"}: code

```
a { font-variant-caps: small-caps; font-variant: normal; }
```
