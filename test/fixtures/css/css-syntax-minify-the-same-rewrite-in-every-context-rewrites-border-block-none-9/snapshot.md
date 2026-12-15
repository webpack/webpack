## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,18] colon[18,19] ident[19,23] right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,24] block[5,24]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,23] name="border-block" name[6,18] value[19,23]
        value: Ident[19,23] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{border-block:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{border-block:none}}
```
