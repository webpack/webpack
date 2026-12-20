## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] number[13,14]integer delim[14,15] number[15,16]integer semicolon[16,17] ident[17,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="grid-area" name[3,12] value[13,16]
      value[0]: Number[13,14] value=1 integer value[13,14]
      value[1]: Delim[14,15] value="/"
      value[2]: Number[15,16] value=1 integer value[15,16]
    declarations[1]: Declaration[17,33] name="grid-row-start" name[17,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: 1/1;
  grid-row-start: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:2/1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-area:2/1}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:1/1;grid-row-start:2}
```
