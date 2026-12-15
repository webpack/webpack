## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] percentage[23,25|23,24]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="p" name[2,3] value[4,26]
      value: Function[4,26] name="-WEBKIT-CALC" name[4,16]
        value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Percentage[23,25] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -webkit-calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:-webkit-calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{p:-WEBKIT-CALC(1px + 1%)}
```
