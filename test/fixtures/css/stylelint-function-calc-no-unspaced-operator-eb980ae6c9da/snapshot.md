## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] left-parenthesis[14,15] left-parenthesis[15,16] dimension[16,19|16,17|17,19]integer delim[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-parenthesis[25,26] right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="top" name[4,7] value[9,27]
      value: Function[9,27] name="calc" name[9,13]
        value: SimpleBlock[14,26] value="("
          value: SimpleBlock[15,25] value="("
            value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
            value[1]: Delim[19,20] value="+"
            value[2]: Whitespace[20,21] value=" "
            value[3]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(((1px+ 1px)));
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(((1px+ 1px)))}
```

## prints {"mode":"copy"}: code

```
a { top: calc(((1px+ 1px))); }
```
