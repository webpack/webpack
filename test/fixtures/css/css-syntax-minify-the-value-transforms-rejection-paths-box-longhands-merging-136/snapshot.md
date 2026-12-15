## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] ident[24,32] semicolon[32,33] ident[33,55] colon[55,56] ident[56,61] semicolon[61,62] ident[62,87] colon[87,88] ident[88,93] semicolon[93,94] ident[94,118] colon[118,119] ident[119,124] right-curly-bracket[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules: QualifiedRule[0,125] block[1,125]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="corner-top-left-shape" name[2,23] value[24,32]
      value: Ident[24,32] value="squircle"
    declarations[1]: Declaration[33,61] name="corner-top-right-shape" name[33,55] value[56,61]
      value: Ident[56,61] value="bevel"
    declarations[2]: Declaration[62,93] name="corner-bottom-right-shape" name[62,87] value[88,93]
      value: Ident[88,93] value="scoop"
    declarations[3]: Declaration[94,124] name="corner-bottom-left-shape" name[94,118] value[119,124]
      value: Ident[119,124] value="notch"
```

## prints {"mode":"beautify"}: code

```
a {
  corner-top-left-shape: squircle;
  corner-top-right-shape: bevel;
  corner-bottom-right-shape: scoop;
  corner-bottom-left-shape: notch;
}

```

## prints {"mode":"minify"}: code

```
a{corner-shape:squircle bevel scoop notch}
```

## prints {"mode":"copy"}: code

```
a{corner-top-left-shape:squircle;corner-top-right-shape:bevel;corner-bottom-right-shape:scoop;corner-bottom-left-shape:notch}
```
