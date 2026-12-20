## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,26] colon[26,27] ident[27,32] semicolon[32,33] ident[33,55] colon[55,56] ident[56,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="corner-start-start-shape" name[2,26] value[27,32]
      value: Ident[27,32] value="bevel"
    declarations[1]: Declaration[33,61] name="corner-end-start-shape" name[33,55] value[56,61]
      value: Ident[56,61] value="notch"
```

## prints {"mode":"beautify"}: code

```
a {
  corner-start-start-shape: bevel;
  corner-end-start-shape: notch;
}

```

## prints {"mode":"minify"}: code

```
a{corner-inline-start-shape:bevel notch}
```

## prints {"mode":"copy"}: code

```
a{corner-start-start-shape:bevel;corner-end-start-shape:notch}
```
