## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,19|14,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,26|22,24|24,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="top" name[4,7] value[9,27]
      value: Function[9,27] name="calc" name[9,13]
        value[0]: Dimension[14,19] name="px" value=100 integer name[17,19] value[14,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="-"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,26] name="vh" value=30 integer name[24,26] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(100px - 30vh);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(100px - 30vh)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(100px - 30vh); }
```
