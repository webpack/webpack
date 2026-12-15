## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,26|22,25|25,26]number semicolon[26,27] whitespace[27,28] ident[28,55] colon[55,56] whitespace[56,57] dimension[57,59|57,58|58,59]integer semicolon[59,60] whitespace[60,61] ident[61,88] colon[88,89] whitespace[89,90] ident[90,93] semicolon[93,94] whitespace[94,95] ident[95,129] colon[129,130] whitespace[130,131] ident[131,135] semicolon[135,136] whitespace[136,137] right-curly-bracket[137,138] end=138
```

## parses: tree

```
Stylesheet[0,138]
  rules: QualifiedRule[0,138] block[2,138]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="transition-delay" name[4,20] value[22,26]
      value: Dimension[22,26] name="s" value=0.5 name[25,26] value[22,25]
    declarations[1]: Declaration[28,59] name="-webkit-transition-duration" name[28,55] value[57,59]
      value: Dimension[57,59] name="s" value=2 integer name[58,59] value[57,58]
    declarations[2]: Declaration[61,93] name="-webkit-transition-property" name[61,88] value[90,93]
      value: Ident[90,93] value="top"
    declarations[3]: Declaration[95,135] name="-webkit-transition-timing-function" name[95,129] value[131,135]
      value: Ident[131,135] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 0.5s;
  -webkit-transition-duration: 2s;
  -webkit-transition-property: top;
  -webkit-transition-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.5s;-webkit-transition-duration:2s;-webkit-transition-property:top;-webkit-transition-timing-function:ease}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 0.5s; -webkit-transition-duration: 2s; -webkit-transition-property: top; -webkit-transition-timing-function: ease; }
```
