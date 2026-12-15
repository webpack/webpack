## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer semicolon[27,28] whitespace[28,29] ident[29,48] colon[48,49] whitespace[49,50] dimension[50,55|50,53|53,55]integer semicolon[55,56] whitespace[56,57] ident[57,83] colon[83,84] whitespace[84,85] ident[85,96] semicolon[96,97] whitespace[97,98] ident[98,117] colon[117,118] whitespace[118,119] ident[119,128] comma[128,129] whitespace[129,130] ident[130,140] semicolon[140,141] whitespace[141,142] right-curly-bracket[142,143] end=143
```

## parses: tree

```
Stylesheet[0,143]
  rules: QualifiedRule[0,143] block[2,143]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="transition-delay" name[4,20] value[22,27]
      value: Dimension[22,27] name="ms" value=500 integer name[25,27] value[22,25]
    declarations[1]: Declaration[29,55] name="transition-duration" name[29,48] value[50,55]
      value: Dimension[50,55] name="ms" value=250 integer name[53,55] value[50,53]
    declarations[2]: Declaration[57,96] name="transition-timing-function" name[57,83] value[85,96]
      value: Ident[85,96] value="ease-in-out"
    declarations[3]: Declaration[98,140] name="transition-property" name[98,117] value[119,140]
      value[0]: Ident[119,128] value="transform"
      value[1]: Comma[128,129] value=","
      value[2]: Whitespace[129,130] value=" "
      value[3]: Ident[130,140] value="visibility"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 500ms;
  transition-duration: 250ms;
  transition-timing-function: ease-in-out;
  transition-property: transform, visibility;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.5s;transition-duration:.25s;transition-timing-function:ease-in-out;transition-property:transform,visibility}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 500ms; transition-duration: 250ms; transition-timing-function: ease-in-out; transition-property: transform, visibility; }
```
