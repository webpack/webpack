## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,31] colon[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] ident[36,47] colon[47,48] dimension[48,51|48,49|49,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
    declarations[1]: Declaration[12,35] name="margin-inline-start" name[12,31] value[32,35]
      value: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
    declarations[2]: Declaration[36,51] name="margin-left" name[36,47] value[48,51]
      value: Dimension[48,51] name="px" value=3 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 0;
  margin-inline-start: 2px;
  margin-left: 3px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:0;margin-inline-start:2px;margin-left:3px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{margin:0;margin-inline-start:2px;margin-left:3px}
```

## prints {"mode":"copy"}: code

```
.a{margin:0;margin-inline-start:2px;margin-left:3px}
```
