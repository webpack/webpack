## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,28] ident[28,42] colon[42,43] whitespace[43,44] ident[44,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
    declarations[1]: Declaration[28,49] name="--custom-prop2" name[28,42] value[44,49]
      value: Ident[44,49] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;
  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
a {

 --custom-prop: value; --custom-prop2: value;
}
```
