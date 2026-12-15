## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] number[16,17]integer delim[17,18] number[18,19]integer semicolon[19,20] ident[20,25] colon[25,26] ident[26,29] semicolon[29,30] ident[30,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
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
      declarations[0]: Declaration[6,19] name="grid-area" name[6,15] value[16,19]
        value[0]: Number[16,17] value=1 integer value[16,17]
        value[1]: Delim[17,18] value="/"
        value[2]: Number[18,19] value=1 integer value[18,19]
      declarations[1]: Declaration[20,29] name="color" name[20,25] value[26,29]
        value: Ident[26,29] value="red"
      declarations[2]: Declaration[30,46] name="grid-row-start" name[30,44] value[45,46]
        value: Number[45,46] value=2 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
.p{.a{grid-area:1/1;color:red;grid-row-start:2}}
```
