## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,13] colon[13,14] number[14,15]integer comma[15,16] whitespace[16,17] delim[17,18] ident[18,27] semicolon[27,28] ident[28,40] colon[40,41] number[41,42]integer whitespace[42,43] delim[43,44] ident[44,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,54] block[4,54]
      prelude: Ident[3,4] value="a"
      declarations[0]: Declaration[5,27] name="grid-row" important name[5,13] value[14,16]
        value[0]: Number[14,15] value=1 integer value[14,15]
        value[1]: Comma[15,16] value=","
      declarations[1]: Declaration[28,53] name="grid-row-end" important name[28,40] value[41,42]
        value: Number[41,42] value=3 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
.p {
  a {
    grid-row: 1, !important;
    grid-row-end: 3 !important;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{a{grid-row:1,!important;grid-row-end:3!important}}
```

## prints {"as":"block-contents","mode":"minify"}: code

```
.p{a{grid-row:1,!important;grid-row-end:3!important}}
```

## prints {"mode":"copy"}: code

```
.p{a{grid-row:1, !important;grid-row-end:3 !important}}
```
