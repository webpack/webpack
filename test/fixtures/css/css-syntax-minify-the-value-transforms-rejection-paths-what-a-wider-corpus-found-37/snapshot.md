## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] function[15,19|15,18] ident[19,22] right-parenthesis[22,23] right-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,41] colon[41,42] dimension[42,45|42,43|43,45]integer semicolon[45,46] ident[46,58] colon[58,59] dimension[59,62|59,60|60,62]integer semicolon[62,63] ident[63,76] colon[76,77] dimension[77,80|77,78|78,80]integer right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules[0]: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,23] name="padding-top" name[3,14] value[15,23]
      value: Function[15,23] name="var" name[15,18]
        value: Ident[19,22] value="--x"
  rules[1]: QualifiedRule[24,81] block[26,81]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,26] value="a"
    declarations[0]: Declaration[27,45] name="padding-bottom" name[27,41] value[42,45]
      value: Dimension[42,45] name="px" value=2 integer name[43,45] value[42,43]
    declarations[1]: Declaration[46,62] name="padding-left" name[46,58] value[59,62]
      value: Dimension[59,62] name="px" value=2 integer name[60,62] value[59,60]
    declarations[2]: Declaration[63,80] name="padding-right" name[63,76] value[77,80]
      value: Dimension[77,80] name="px" value=2 integer name[78,80] value[77,78]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: var(--x);
}
.a {
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:var(--x);padding-bottom:2px;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:var(--x)}.a{padding-bottom:2px;padding-left:2px;padding-right:2px}
```
