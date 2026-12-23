## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] comma[26,27] dimension[27,32|27,28|28,32]integer right-curly-bracket[32,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,55] colon[55,56] ident[56,60] comma[60,61] ident[61,67] whitespace[67,68] ident[68,77] comma[77,78] dimension[78,81|78,79|79,81]integer right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="background-position" name[2,21] value[22,32]
      value[0]: Ident[22,26] value="left"
      value[1]: Comma[26,27] value=","
      value[2]: Dimension[27,32] name="vmax" value=0 integer name[28,32] value[27,28]
  rules[1]: QualifiedRule[34,82] block[35,82]
    prelude: Ident[34,35] value="b"
    declarations: Declaration[36,81] name="background-position" name[36,55] value[56,81]
      value[0]: Ident[56,60] value="left"
      value[1]: Comma[60,61] value=","
      value[2]: Ident[61,67] value="bottom"
      value[3]: Whitespace[67,68] value=" "
      value[4]: Ident[68,77] value="center"
      value[5]: Comma[77,78] value=","
      value[6]: Dimension[78,81] name="px" value=0 integer name[79,81] value[78,79]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left, 0vmax;
}
b {
  background-position:
    left,
    bottom \63 enter,
    0px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%,0}b{background-position:0%,bottom,0}
```

## prints {"mode":"copy"}: code

```
a{background-position:left,0vmax}
b{background-position:left,bottom \63 enter,0px}
```
