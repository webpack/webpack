## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] ident[14,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,19] block[5,19]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,18] name="outline" name[6,13] value[14,18]
        value: Ident[14,18] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{outline:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{outline:none}}
```
