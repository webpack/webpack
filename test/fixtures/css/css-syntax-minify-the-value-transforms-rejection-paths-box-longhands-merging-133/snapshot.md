## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,24] colon[24,25] ident[25,30] semicolon[30,31] ident[31,52] colon[52,53] ident[53,58] semicolon[58,59] ident[59,83] colon[83,84] ident[84,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[1,90]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,30] name="corner-top-right-shape" name[2,24] value[25,30]
      value: Ident[25,30] value="notch"
    declarations[1]: Declaration[31,58] name="corner-top-left-shape" name[31,52] value[53,58]
      value: Ident[53,58] value="bevel"
    declarations[2]: Declaration[59,89] name="corner-bottom-left-shape" name[59,83] value[84,89]
      value: Ident[84,89] value="scoop"
```

## prints {"mode":"beautify"}: code

```
a {
  corner-top-right-shape: notch;
  corner-top-left-shape: bevel;
  corner-bottom-left-shape: scoop;
}

```

## prints {"mode":"minify"}: code

```
a{corner-top-right-shape:notch;corner-left-shape:bevel scoop}
```

## prints {"mode":"copy"}: code

```
a{corner-top-right-shape:notch;corner-top-left-shape:bevel;corner-bottom-left-shape:scoop}
```
