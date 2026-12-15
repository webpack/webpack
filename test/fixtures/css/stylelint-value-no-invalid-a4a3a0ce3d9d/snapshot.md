## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer comma[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="height" name[4,10] value[12,29]
      value: Function[12,29] name="min" name[12,15]
        value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=2 integer value[22,23]
        value[5]: Comma[23,24] value=","
        value[6]: Whitespace[24,25] value=" "
        value[7]: Dimension[25,28] name="px" value=5 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  height: min(1px + 2, 5px);
}

```

## prints {"mode":"minify"}: code

```
a{height:min(1px + 2,5px)}
```

## prints {"mode":"copy"}: code

```
a { height: min(1px + 2, 5px); }
```
