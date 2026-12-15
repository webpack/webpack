## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] number[28,29]integer whitespace[29,30] delim[30,31] ident[31,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="margin" important name[4,10] value[12,29]
      value[0]: Function[12,27] name="calc" name[12,16]
        value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(1px + 2px) 0 !important;
}

```

## prints {"mode":"minify"}: code

```
a{margin:3px 0!important}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(1px + 2px) 0 !important; }
```
