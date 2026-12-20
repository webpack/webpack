## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] dimension[19,22|19,20|20,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] ident[30,43] colon[43,44] number[44,45]integer semicolon[45,46] ident[46,60] colon[60,61] number[61,62]integer semicolon[62,63] ident[63,75] colon[75,76] number[76,77]integer right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="padding-top" name[2,13] value[14,29]
      value: Function[14,29] name="calc" name[14,18]
        value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Delim[23,24] value="+"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,28] name="em" value=1 integer name[26,28] value[25,26]
    declarations[1]: Declaration[30,45] name="padding-right" name[30,43] value[44,45]
      value: Number[44,45] value=0 integer value[44,45]
    declarations[2]: Declaration[46,62] name="padding-bottom" name[46,60] value[61,62]
      value: Number[61,62] value=0 integer value[61,62]
    declarations[3]: Declaration[63,77] name="padding-left" name[63,75] value[76,77]
      value: Number[76,77] value=0 integer value[76,77]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-top: calc(1px + 1em);
  padding-right: 0;
  padding-bottom: 0;
  padding-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1px + 1em)0 0}
```

## prints {"mode":"copy"}: code

```
a{padding-top:calc(1px + 1em);padding-right:0;padding-bottom:0;padding-left:0}
```
