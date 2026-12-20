## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,19|4,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,23] name="-webk-keyframes" name[4,19] block[21,23]
      prelude[0]: Whitespace[19,20] value=" "
      prelude[1]: Ident[20,21] value="k"
```

## prints {"mode":"beautify"}: code

```
.p {
  @-webk-keyframes k {
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@-webk-keyframes k{}}
```

## prints {"environment":{"browsers":["edge 18"]},"mode":"minify"}: code

```
.p{@-webk-keyframes k{}}
```

## prints {"mode":"copy"}: code

```
.p{@-webk-keyframes k{}}
```
