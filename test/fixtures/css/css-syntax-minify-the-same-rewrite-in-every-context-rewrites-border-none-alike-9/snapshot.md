## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] ident[13,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,18] block[5,18]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,17] name="border" name[6,12] value[13,17]
        value: Ident[13,17] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{border:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{border:none}}
```
