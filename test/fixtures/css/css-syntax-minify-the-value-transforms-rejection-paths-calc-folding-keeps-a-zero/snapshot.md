## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] dimension[15,19|15,16|16,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,26|22,23|23,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="x" name[2,3] value[4,27]
      value: Function[4,27] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="+"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Dimension[15,19] name="deg" value=1 integer name[16,19] value[15,16]
        value[5]: Whitespace[19,20] value=" "
        value[6]: Delim[20,21] value="-"
        value[7]: Whitespace[21,22] value=" "
        value[8]: Dimension[22,26] name="deg" value=1 integer name[23,26] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1px + 1deg - 1deg);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1px + 0deg)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1px + 1deg - 1deg)}
```
