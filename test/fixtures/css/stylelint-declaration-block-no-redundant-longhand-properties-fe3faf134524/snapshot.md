## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,28] colon[28,29] whitespace[29,30] dimension[30,34|30,33|33,34]number semicolon[34,35] whitespace[35,36] ident[36,55] colon[55,56] whitespace[56,57] dimension[57,59|57,58|58,59]integer semicolon[59,60] whitespace[60,61] ident[61,80] colon[80,81] whitespace[81,82] ident[82,85] semicolon[85,86] whitespace[86,87] ident[87,113] colon[113,114] whitespace[114,115] ident[115,119] semicolon[119,120] whitespace[120,121] right-curly-bracket[121,122] end=122
```

## parses: tree

```
Stylesheet[0,122]
  rules: QualifiedRule[0,122] block[2,122]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="-webkit-transition-delay" name[4,28] value[30,34]
      value: Dimension[30,34] name="s" value=0.5 name[33,34] value[30,33]
    declarations[1]: Declaration[36,59] name="transition-duration" name[36,55] value[57,59]
      value: Dimension[57,59] name="s" value=2 integer name[58,59] value[57,58]
    declarations[2]: Declaration[61,85] name="transition-property" name[61,80] value[82,85]
      value: Ident[82,85] value="top"
    declarations[3]: Declaration[87,119] name="transition-timing-function" name[87,113] value[115,119]
      value: Ident[115,119] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-delay: 0.5s;
  transition-duration: 2s;
  transition-property: top;
  transition-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-delay:.5s;transition-duration:2s;transition-property:top;transition-timing-function:ease}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-delay: 0.5s; transition-duration: 2s; transition-property: top; transition-timing-function: ease; }
```
