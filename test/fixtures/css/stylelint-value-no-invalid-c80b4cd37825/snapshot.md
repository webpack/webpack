## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] percentage[14,18|14,17]integer whitespace[18,19] delim[19,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="top" name[4,7] value[9,26]
      value: Function[9,26] name="calc" name[9,13]
        value[0]: Percentage[14,18] value=100 integer value[14,17]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="-"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,25] name="px" value=10 integer name[23,25] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(100% - 10px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(100% - 10px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(100% - 10px); }
```
