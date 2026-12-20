## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,20|16,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] function[36,41|36,40] dimension[41,45|41,43|43,45]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,52|48,49|49,52]integer right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="width" name[4,9] value[11,27]
      value: Function[11,27] name="calc" name[11,15]
        value[0]: Dimension[16,20] name="px" value=10 integer name[18,20] value[16,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
    declarations[1]: Declaration[29,53] name="width" name[29,34] value[36,53]
      value: Function[36,53] name="calc" name[36,40]
        value[0]: Dimension[41,45] name="px" value=10 integer name[43,45] value[41,43]
        value[1]: Whitespace[45,46] value=" "
        value[2]: Delim[46,47] value="+"
        value[3]: Whitespace[47,48] value=" "
        value[4]: Dimension[48,52] name="rem" value=2 integer name[49,52] value[48,49]
```

## prints {"mode":"beautify"}: code

```
p {
  width: calc(10px + 2px);
  width: calc(10px + 2rem);
}

```

## prints {"mode":"minify"}: code

```
p{width:12px;width:calc(10px + 2rem)}
```

## prints {"mode":"copy"}: code

```
p { width: calc(10px + 2px); width: calc(10px + 2rem); }
```
