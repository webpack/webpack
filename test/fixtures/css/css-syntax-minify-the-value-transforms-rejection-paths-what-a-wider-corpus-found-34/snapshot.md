## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,29] colon[29,30] dimension[30,33|30,31|31,33]integer whitespace[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] ident[38,49] colon[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] ident[54,66] colon[66,67] dimension[67,70|67,68|68,70]integer right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[2,71]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,15] name="margin-top" name[3,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
    declarations[1]: Declaration[16,37] name="margin-bottom" name[16,29] value[30,37]
      value[0]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
      value[1]: Whitespace[33,34] value=" "
      value[2]: Dimension[34,37] name="px" value=2 integer name[35,37] value[34,35]
    declarations[2]: Declaration[38,53] name="margin-left" name[38,49] value[50,53]
      value: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
    declarations[3]: Declaration[54,70] name="margin-right" name[54,66] value[67,70]
      value: Dimension[67,70] name="px" value=2 integer name[68,70] value[67,68]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 0;
  margin-bottom: 1px 2px;
  margin-left: 2px;
  margin-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin-top:0;margin-bottom:1px 2px;margin-left:2px;margin-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:0;margin-bottom:1px 2px;margin-left:2px;margin-right:2px}
```
