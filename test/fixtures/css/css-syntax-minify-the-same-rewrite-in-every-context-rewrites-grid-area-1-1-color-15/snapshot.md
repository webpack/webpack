## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] ident[16,25] colon[25,26] number[26,27]integer delim[27,28] number[28,29]integer right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,30] block[5,30]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
      declarations[1]: Declaration[16,29] name="grid-area" name[16,25] value[26,29]
        value[0]: Number[26,27] value=2 integer value[26,27]
        value[1]: Delim[27,28] value="/"
        value[2]: Number[28,29] value=1 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    color: red;
    grid-area: 2/1;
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
.p{.a{color:red;grid-area:2/1}}
```
