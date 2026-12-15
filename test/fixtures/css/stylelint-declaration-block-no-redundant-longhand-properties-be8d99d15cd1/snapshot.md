## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,31] ident[31,50] colon[50,51] whitespace[51,52] ident[52,58] semicolon[58,59] whitespace[59,60] ident[60,79] colon[79,80] whitespace[80,81] ident[81,87] semicolon[87,88] whitespace[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[2,90]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="border-inline-color" name[4,23] value[25,29]
      value: Ident[25,29] value="blue"
    declarations[1]: Declaration[31,58] name="border-inline-style" name[31,50] value[52,58]
      value: Ident[52,58] value="dashed"
    declarations[2]: Declaration[60,87] name="border-inline-width" name[60,79] value[81,87]
      value: Ident[81,87] value="medium"
```

## prints {"mode":"beautify"}: code

```
a {
  border-inline-color: blue;
  border-inline-style: dashed;
  border-inline-width: medium;
}

```

## prints {"mode":"minify"}: code

```
a{border-inline-color:blue;border-inline-style:dashed;border-inline-width:medium}
```

## prints {"mode":"copy"}: code

```
a { border-inline-color: blue; border-inline-style: dashed; border-inline-width: medium; }
```
