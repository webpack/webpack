## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,28] semicolon[28,29] whitespace[29,30] ident[30,34] colon[34,35] whitespace[35,36] ident[36,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="font-variant" name[4,16] value[18,28]
      value: Ident[18,28] value="small-caps"
    declarations[1]: Declaration[30,46] name="font" name[30,34] value[36,46]
      value: Ident[36,46] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant: small-caps;
  font: sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-variant:small-caps;font:sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-variant: small-caps; font: sans-serif; }
```
