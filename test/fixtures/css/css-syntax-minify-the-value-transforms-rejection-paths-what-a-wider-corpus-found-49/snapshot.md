## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,61] colon[61,62] dimension[62,65|62,63|63,65]integer semicolon[65,66] ident[66,79] colon[79,80] dimension[80,83|80,81|81,83]integer right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
  rules[1]: QualifiedRule[27,84] block[29,84]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="a"
    declarations[0]: Declaration[30,48] name="padding-bottom" name[30,44] value[45,48]
      value: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
    declarations[1]: Declaration[49,65] name="padding-left" name[49,61] value[62,65]
      value: Dimension[62,65] name="px" value=2 integer name[63,65] value[62,63]
    declarations[2]: Declaration[66,83] name="padding-right" name[66,79] value[80,83]
      value: Dimension[80,83] name="px" value=2 integer name[81,83] value[80,81]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  color: red;
}
.a {
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;padding:0 2px 2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;color:red}.a{padding-bottom:2px;padding-left:2px;padding-right:2px}
```
