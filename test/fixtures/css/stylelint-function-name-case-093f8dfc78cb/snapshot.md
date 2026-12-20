## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] percentage[17,19|17,18]integer whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,26|22,24|24,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="Margin" name[4,10] value[12,27]
      value: Function[12,27] name="CALC" name[12,16]
        value[0]: Percentage[17,19] value=5 integer value[17,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="-"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,26] name="em" value=10 integer name[24,26] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(5% - 10em);
}

```

## prints {"mode":"minify"}: code

```
a{margin:calc(5% - 10em)}
```

## prints {"mode":"copy"}: code

```
a { Margin: CALC(5% - 10em); }
```
