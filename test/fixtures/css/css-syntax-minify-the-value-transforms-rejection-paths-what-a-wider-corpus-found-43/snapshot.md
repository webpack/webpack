## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,31] colon[31,32] dimension[32,35|32,33|33,35]integer right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,53] colon[53,54] dimension[54,57|54,55|55,57]integer semicolon[57,58] ident[58,70] colon[70,71] dimension[71,74|71,72|72,74]integer semicolon[74,75] ident[75,88] colon[88,89] dimension[89,92|89,90|90,92]integer right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules[0]: QualifiedRule[0,36] block[2,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,35] name="padding-inline" name[17,31] value[32,35]
      value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
  rules[1]: QualifiedRule[36,93] block[38,93]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="a"
    declarations[0]: Declaration[39,57] name="padding-bottom" name[39,53] value[54,57]
      value: Dimension[54,57] name="px" value=2 integer name[55,57] value[54,55]
    declarations[1]: Declaration[58,74] name="padding-left" name[58,70] value[71,74]
      value: Dimension[71,74] name="px" value=2 integer name[72,74] value[71,72]
    declarations[2]: Declaration[75,92] name="padding-right" name[75,88] value[89,92]
      value: Dimension[89,92] name="px" value=2 integer name[90,92] value[89,90]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  padding-inline: 1px;
}
.a {
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding-inline:1px;padding-bottom:2px;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;padding-inline:1px}.a{padding-bottom:2px;padding-left:2px;padding-right:2px}
```
