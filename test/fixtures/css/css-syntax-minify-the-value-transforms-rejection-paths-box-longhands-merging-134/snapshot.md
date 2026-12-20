## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,24] colon[24,25] ident[25,30] semicolon[30,31] ident[31,55] colon[55,56] ident[56,61] semicolon[61,62] ident[62,84] colon[84,85] ident[85,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: QualifiedRule[0,91] block[1,91]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,30] name="corner-end-start-shape" name[2,24] value[25,30]
      value: Ident[25,30] value="scoop"
    declarations[1]: Declaration[31,61] name="corner-start-start-shape" name[31,55] value[56,61]
      value: Ident[56,61] value="bevel"
    declarations[2]: Declaration[62,90] name="corner-start-end-shape" name[62,84] value[85,90]
      value: Ident[85,90] value="notch"
```

## prints {"mode":"beautify"}: code

```
a {
  corner-end-start-shape: scoop;
  corner-start-start-shape: bevel;
  corner-start-end-shape: notch;
}

```

## prints {"mode":"minify"}: code

```
a{corner-end-start-shape:scoop;corner-block-start-shape:bevel notch}
```

## prints {"mode":"copy"}: code

```
a{corner-end-start-shape:scoop;corner-start-start-shape:bevel;corner-start-end-shape:notch}
```
