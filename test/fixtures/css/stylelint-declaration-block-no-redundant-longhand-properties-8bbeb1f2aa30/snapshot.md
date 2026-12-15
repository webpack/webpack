## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] ident[30,48] colon[48,49] whitespace[49,50] ident[50,56] semicolon[56,57] whitespace[57,58] ident[58,76] colon[76,77] whitespace[77,78] ident[78,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="border-block-color" name[4,22] value[24,28]
      value: Ident[24,28] value="blue"
    declarations[1]: Declaration[30,56] name="border-block-style" name[30,48] value[50,56]
      value: Ident[50,56] value="dashed"
    declarations[2]: Declaration[58,84] name="border-block-width" name[58,76] value[78,84]
      value: Ident[78,84] value="medium"
```

## prints {"mode":"beautify"}: code

```
a {
  border-block-color: blue;
  border-block-style: dashed;
  border-block-width: medium;
}

```

## prints {"mode":"minify"}: code

```
a{border-block-color:blue;border-block-style:dashed;border-block-width:medium}
```

## prints {"mode":"copy"}: code

```
a { border-block-color: blue; border-block-style: dashed; border-block-width: medium; }
```
