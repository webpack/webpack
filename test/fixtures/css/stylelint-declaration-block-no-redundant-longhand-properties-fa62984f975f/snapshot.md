## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] ident[27,45] colon[45,46] whitespace[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] whitespace[51,52] ident[52,71] colon[71,72] whitespace[72,73] dimension[73,76|73,74|74,76]integer semicolon[76,77] whitespace[77,78] ident[78,95] colon[95,96] whitespace[96,97] dimension[97,100|97,98|98,100]integer semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules: QualifiedRule[0,103] block[2,103]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="border-top-width" name[4,20] value[22,25]
      value: Dimension[22,25] name="px" value=0 integer name[23,25] value[22,23]
    declarations[1]: Declaration[27,50] name="border-right-width" name[27,45] value[47,50]
      value: Dimension[47,50] name="px" value=1 integer name[48,50] value[47,48]
    declarations[2]: Declaration[52,76] name="border-bottom-width" name[52,71] value[73,76]
      value: Dimension[73,76] name="px" value=2 integer name[74,76] value[73,74]
    declarations[3]: Declaration[78,100] name="border-left-width" name[78,95] value[97,100]
      value: Dimension[97,100] name="px" value=3 integer name[98,100] value[97,98]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 0px;
  border-right-width: 1px;
  border-bottom-width: 2px;
  border-left-width: 3px;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:0 1px 2px 3px}
```

## prints {"mode":"copy"}: code

```
a { border-top-width: 0px; border-right-width: 1px; border-bottom-width: 2px; border-left-width: 3px; }
```
