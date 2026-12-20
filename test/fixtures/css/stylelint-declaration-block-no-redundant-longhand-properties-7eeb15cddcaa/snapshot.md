## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] number[20,21]integer semicolon[21,22] whitespace[22,23] ident[23,35] colon[35,36] whitespace[36,37] number[37,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="grid-row-start" name[4,18] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
    declarations[1]: Declaration[23,38] name="grid-row-end" name[23,35] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-row-end: 2;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2}
```

## prints {"mode":"copy"}: code

```
a { grid-row-start: 1; grid-row-end: 2; }
```
