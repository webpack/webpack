## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,78] colon[78,79] dimension[79,82|79,80|80,82]integer semicolon[82,83] ident[83,102] colon[102,103] string[103,106|104,105] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules: QualifiedRule[0,107] block[1,107]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row-start" name[2,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,33] name="grid-row-end" name[19,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
    declarations[2]: Declaration[34,56] name="grid-template-rows" name[34,52] value[53,56]
      value: Dimension[53,56] name="px" value=1 integer name[54,56] value[53,54]
    declarations[3]: Declaration[57,82] name="grid-template-columns" name[57,78] value[79,82]
      value: Dimension[79,82] name="px" value=2 integer name[80,82] value[79,80]
    declarations[4]: Declaration[83,106] name="grid-template-areas" name[83,102] value[103,106]
      value: String[103,106] value="a" value[104,105]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-row-end: 2;
  grid-template-rows: 1px;
  grid-template-columns: 2px;
  grid-template-areas: "a";
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2;grid-template:"a"1px/2px}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:1;grid-row-end:2;grid-template-rows:1px;grid-template-columns:2px;grid-template-areas:"a"}
```
