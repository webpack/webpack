## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,19] ident[19,32] colon[32,33] whitespace[33,34] ident[34,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] value[11,15]
      value: Dimension[11,15] name="px" value=15 integer name[13,15] value[11,13]
    declarations[1]: Declaration[19,39] name="--custom-prop" name[19,32] value[34,39]
      value: Ident[34,39] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;top:15px}
```

## prints {"mode":"copy"}: code

```
a {
  top: 15px;
  --custom-prop: value;
}
```
