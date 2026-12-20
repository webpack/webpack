## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] percentage[17,20|17,19]integer whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="margin" name[4,10] value[12,29]
      value: Function[12,29] name="calc" name[12,16]
        value[0]: Percentage[17,20] value=50 integer value[17,19]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="-"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,28] name="px" value=100 integer name[26,28] value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(50% - 100px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:calc(50% - 100px)}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(50% - 100px) }
```
