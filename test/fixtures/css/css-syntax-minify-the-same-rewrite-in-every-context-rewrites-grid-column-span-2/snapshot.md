## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] ident[15,19] whitespace[19,20] number[20,21]integer delim[21,22] number[22,23]integer semicolon[23,24] ident[24,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,23] name="grid-column" name[3,14] value[15,23]
      value[0]: Ident[15,19] value="span"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Number[20,21] value=2 integer value[20,21]
      value[3]: Delim[21,22] value="/"
      value[4]: Number[22,23] value=3 integer value[22,23]
    declarations[1]: Declaration[24,43] name="grid-column-start" name[24,41] value[42,43]
      value: Number[42,43] value=1 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-column: span 2/3;
  grid-column-start: 1;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-column:1/3}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-column:1/3}
```

## prints {"mode":"copy"}: code

```
.a{grid-column:span 2/3;grid-column-start:1}
```
