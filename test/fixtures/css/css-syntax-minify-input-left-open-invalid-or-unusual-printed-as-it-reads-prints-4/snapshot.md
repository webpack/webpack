## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,21|4,21] whitespace[21,22] ident[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] at-keyword[25,43|26,43] whitespace[43,44] ident[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: AtRule[3,25] name="-webkit-keyframes" name[4,21] block[23,25]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: Ident[22,23] value="k"
    rules[1]: AtRule[25,47] name="-webkit-keyframes" name[26,43] block[45,47]
      prelude[0]: Whitespace[43,44] value=" "
      prelude[1]: Ident[44,45] value="k"
```

## prints {"mode":"beautify"}: code

```
.p {
  @-webkit-keyframes k {
  }
  @-webkit-keyframes k {
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@-webkit-keyframes k{}}
```

## prints {"environment":{"browsers":["chrome 80"]},"transforms":{"shortenMediaQueries":false,"foldCase":false,"reduceFunctions":false},"mode":"minify"}: code

```
.p{@-webkit-keyframes k{}}
```

## prints {"mode":"copy"}: code

```
.p{@-webkit-keyframes k{}@-webkit-keyframes k{}}
```
