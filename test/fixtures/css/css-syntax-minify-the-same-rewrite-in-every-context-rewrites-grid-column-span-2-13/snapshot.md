## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,30] colon[30,31] number[31,32]integer delim[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="starting-style" name[1,15] block[15,36]
    rules: QualifiedRule[16,35] block[18,35]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,34] name="grid-column" name[19,30] value[31,34]
        value[0]: Number[31,32] value=1 integer value[31,32]
        value[1]: Delim[32,33] value="/"
        value[2]: Number[33,34] value=3 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    grid-column: 1/3;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{grid-column:1/3}}
```
