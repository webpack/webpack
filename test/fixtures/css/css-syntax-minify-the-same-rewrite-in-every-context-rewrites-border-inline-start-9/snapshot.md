## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,31] block[5,31]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,30] name="border-inline-start" name[6,25] value[26,30]
        value: Ident[26,30] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{border-inline-start:none}}
```
