## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] function[15,19|15,18] ident[19,22] right-parenthesis[22,23] semicolon[23,24] ident[24,38] colon[38,39] dimension[39,42|39,40|40,42]integer semicolon[42,43] ident[43,55] colon[55,56] dimension[56,59|56,57|57,59]integer semicolon[59,60] ident[60,73] colon[73,74] dimension[74,77|74,75|75,77]integer right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[2,78]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,23] name="padding-top" name[3,14] value[15,23]
      value: Function[15,23] name="var" name[15,18]
        value: Ident[19,22] value="--x"
    declarations[1]: Declaration[24,42] name="padding-bottom" name[24,38] value[39,42]
      value: Dimension[39,42] name="px" value=2 integer name[40,42] value[39,40]
    declarations[2]: Declaration[43,59] name="padding-left" name[43,55] value[56,59]
      value: Dimension[56,59] name="px" value=2 integer name[57,59] value[56,57]
    declarations[3]: Declaration[60,77] name="padding-right" name[60,73] value[74,77]
      value: Dimension[74,77] name="px" value=2 integer name[75,77] value[74,75]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: var(--x);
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
.a{padding-top:var(--x);padding-bottom:2px;padding-left:2px;padding-right:2px}
```
