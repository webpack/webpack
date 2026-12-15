## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] function[21,28|21,27] number[28,29]integer comma[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] ident[35,56] colon[56,57] dimension[57,60|57,58|58,60]integer semicolon[60,61] ident[61,80] colon[80,81] string[81,84|82,83] whitespace[84,85] string[85,88|86,87] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,89] block[1,89]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,34] name="grid-template-rows" name[2,20] value[21,34]
      value: Function[21,34] name="repeat" name[21,27]
        value[0]: Number[28,29] value=2 integer value[28,29]
        value[1]: Comma[29,30] value=","
        value[2]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    declarations[1]: Declaration[35,60] name="grid-template-columns" name[35,56] value[57,60]
      value: Dimension[57,60] name="px" value=3 integer name[58,60] value[57,58]
    declarations[2]: Declaration[61,88] name="grid-template-areas" name[61,80] value[81,88]
      value[0]: String[81,84] value="a" value[82,83]
      value[1]: Whitespace[84,85] value=" "
      value[2]: String[85,88] value="b" value[86,87]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: repeat(2, 1px);
  grid-template-columns: 3px;
  grid-template-areas: "a" "b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:repeat(2,1px);grid-template-columns:3px;grid-template-areas:"a""b"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:repeat(2,1px);grid-template-columns:3px;grid-template-areas:"a" "b"}
```
