## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] whitespace[21,22] ident[22,36] colon[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] ident[45,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] ident[49,61] colon[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] whitespace[67,68] ident[68,81] colon[81,82] whitespace[82,83] dimension[83,86|83,84|84,86]integer semicolon[86,87] whitespace[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules[0]: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,20] name="padding-top" name[4,15] value[17,20]
      value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    declarations[1]: Declaration[22,41] name="padding-bottom" name[22,36] value[38,41]
      value: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
  rules[1]: QualifiedRule[45,89] block[47,89]
    prelude[0]: Ident[45,46] value="b"
    prelude[1]: Whitespace[46,47] value=" "
    declarations[0]: Declaration[49,66] name="padding-left" name[49,61] value[63,66]
      value: Dimension[63,66] name="px" value=1 integer name[64,66] value[63,64]
    declarations[1]: Declaration[68,86] name="padding-right" name[68,81] value[83,86]
      value: Dimension[83,86] name="px" value=1 integer name[84,86] value[83,84]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-top: 1px;
  padding-bottom: 1px;
}
b {
  padding-left: 1px;
  padding-right: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-top:1px;padding-bottom:1px}b{padding-left:1px;padding-right:1px}
```

## prints {"mode":"copy"}: code

```
a { padding-top: 1px; padding-bottom: 1px; } b { padding-left: 1px; padding-right: 1px; }
```
