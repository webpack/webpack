## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] dimension[19,22|19,20|20,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="margin-left" name[2,13] value[14,29]
      value: Function[14,29] name="calc" name[14,18]
        value[0]: Dimension[19,22] name="px" value=0 integer name[20,22] value[19,20]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Delim[23,24] value="-"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,28] name="px" value=5 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: calc(0px - 5px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:-5px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:calc(0px - 5px)}
```
