## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,32] semicolon[32,33] whitespace[33,34] ident[34,38] colon[38,39] whitespace[39,40] ident[40,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="font-variant" name[4,16] value[18,32]
      value: Ident[18,32] value="all-small-caps"
    declarations[1]: Declaration[34,50] name="font" name[34,38] value[40,50]
      value: Ident[40,50] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant: all-small-caps;
  font: sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-variant:all-small-caps;font:sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-variant: all-small-caps; font: sans-serif; }
```
