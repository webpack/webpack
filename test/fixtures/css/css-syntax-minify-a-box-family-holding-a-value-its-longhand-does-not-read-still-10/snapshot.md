## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,24] semicolon[24,25] ident[25,43] colon[43,44] ident[44,48] semicolon[48,49] ident[49,68] colon[68,69] ident[69,74] semicolon[74,75] ident[75,92] colon[92,93] ident[93,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[1,98]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="border-top-style" name[2,18] value[19,24]
      value: Ident[19,24] value="solid"
    declarations[1]: Declaration[25,48] name="border-right-style" name[25,43] value[44,48]
      value: Ident[44,48] value="none"
    declarations[2]: Declaration[49,74] name="border-bottom-style" name[49,68] value[69,74]
      value: Ident[69,74] value="solid"
    declarations[3]: Declaration[75,97] name="border-left-style" name[75,92] value[93,97]
      value: Ident[93,97] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-style: solid;
  border-right-style: none;
  border-bottom-style: solid;
  border-left-style: none;
}

```

## prints {"mode":"minify"}: code

```
a{border-style:solid none}
```

## prints {"mode":"copy"}: code

```
a{border-top-style:solid;border-right-style:none;border-bottom-style:solid;border-left-style:none}
```
