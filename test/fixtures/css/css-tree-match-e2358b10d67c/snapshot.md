## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,14|4,13] dimension[14,18|14,15|15,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] dimension[21,26|21,22|22,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="p" name[2,3] value[4,27]
      value: Function[4,27] name="-moz-calc" name[4,13]
        value[0]: Dimension[14,18] name="deg" value=1 integer name[15,18] value[14,15]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,26] name="grad" value=1 integer name[22,26] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -moz-calc(1deg + 1grad);
}

```

## prints {"mode":"minify"}: code

```
a{p:-moz-calc(1deg + 1grad)}
```

## prints {"mode":"copy"}: code

```
a{p:-moz-calc(1deg + 1grad)}
```
