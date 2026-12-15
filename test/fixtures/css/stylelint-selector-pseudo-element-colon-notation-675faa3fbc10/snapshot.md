## tokenizes: tokens

```
ident[0,2] colon[2,3] colon[3,4] ident[4,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,33] colon[33,34] whitespace[34,35] ident[35,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[11,50]
    prelude[0]: Ident[0,2] value="li"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Colon[3,4] value=":"
    prelude[3]: Ident[4,10] value="marker"
    prelude[4]: Whitespace[10,11] value=" "
    declarations: Declaration[13,47] name="font-variant-numeric" name[13,33] value[35,47]
      value: Ident[35,47] value="tabular-nums"
```

## prints {"mode":"beautify"}: code

```
li::marker {
  font-variant-numeric: tabular-nums;
}

```

## prints {"mode":"minify"}: code

```
li::marker{font-variant-numeric:tabular-nums}
```

## prints {"mode":"copy"}: code

```
li::marker { font-variant-numeric: tabular-nums; }
```
