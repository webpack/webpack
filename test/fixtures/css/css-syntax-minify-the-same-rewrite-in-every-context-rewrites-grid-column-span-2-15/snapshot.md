## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,17] colon[17,18] number[18,19]integer delim[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,22] block[5,22]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,21] name="grid-column" name[6,17] value[18,21]
        value[0]: Number[18,19] value=1 integer value[18,19]
        value[1]: Delim[19,20] value="/"
        value[2]: Number[20,21] value=3 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    grid-column: 1/3;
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
.p{.a{grid-column:1/3}}
```
