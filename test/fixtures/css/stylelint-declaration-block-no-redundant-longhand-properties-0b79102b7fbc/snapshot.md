## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] ident[26,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="grid-column-start" name[4,21] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
    declarations[1]: Declaration[26,44] name="grid-column-end" name[26,41] value[43,44]
      value: Number[43,44] value=2 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column-start: 1;
  grid-column-end: 2;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:1/2}
```

## prints {"mode":"copy"}: code

```
a { grid-column-start: 1; grid-column-end: 2; }
```
