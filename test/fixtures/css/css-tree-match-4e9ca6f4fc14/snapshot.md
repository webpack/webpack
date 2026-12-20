## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] percentage[17,19|17,18]integer whitespace[19,20] delim[20,21] whitespace[21,22] percentage[22,24|22,23]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="p" name[2,3] value[4,25]
      value: Function[4,25] name="-WEBKIT-CALC" name[4,16]
        value[0]: Percentage[17,19] value=1 integer value[17,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Percentage[22,24] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -webkit-calc(1% + 2%);
}

```

## prints {"mode":"minify"}: code

```
a{p:-webkit-calc(1% + 2%)}
```

## prints {"mode":"copy"}: code

```
a{p:-WEBKIT-CALC(1% + 2%)}
```
