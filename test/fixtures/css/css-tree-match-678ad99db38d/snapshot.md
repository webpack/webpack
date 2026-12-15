## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] dimension[17,21|17,18|18,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,29|24,25|25,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="p" name[2,3] value[4,30]
      value: Function[4,30] name="-WEBKIT-CALC" name[4,16]
        value[0]: Dimension[17,21] name="deg" value=1 integer name[18,21] value[17,18]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,29] name="grad" value=1 integer name[25,29] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -webkit-calc(1deg + 1grad);
}

```

## prints {"mode":"minify"}: code

```
a{p:-webkit-calc(1deg + 1grad)}
```

## prints {"mode":"copy"}: code

```
a{p:-WEBKIT-CALC(1deg + 1grad)}
```
