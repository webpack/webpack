## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,17] colon[17,18] ident[18,22] whitespace[22,23] number[23,24]integer delim[24,25] number[25,26]integer semicolon[26,27] ident[27,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,47] block[5,47]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,26] name="grid-column" name[6,17] value[18,26]
        value[0]: Ident[18,22] value="span"
        value[1]: Whitespace[22,23] value=" "
        value[2]: Number[23,24] value=2 integer value[23,24]
        value[3]: Delim[24,25] value="/"
        value[4]: Number[25,26] value=3 integer value[25,26]
      declarations[1]: Declaration[27,46] name="grid-column-start" name[27,44] value[45,46]
        value: Number[45,46] value=1 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
.p{.a{grid-column:span 2/3;grid-column-start:1}}
```
