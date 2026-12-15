## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] ident[33,53] colon[53,54] whitespace[54,55] ident[55,59] semicolon[59,60] whitespace[60,61] ident[61,86] colon[86,87] whitespace[87,88] ident[88,92] semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: QualifiedRule[0,95] block[2,95]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="font-synthesis-weight" name[4,25] value[27,31]
      value: Ident[27,31] value="aut3"
    declarations[1]: Declaration[33,59] name="font-synthesis-style" name[33,53] value[55,59]
      value: Ident[55,59] value="none"
    declarations[2]: Declaration[61,92] name="font-synthesis-small-caps" name[61,86] value[88,92]
      value: Ident[88,92] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  font-synthesis-weight: aut3;
  font-synthesis-style: none;
  font-synthesis-small-caps: auto;
}

```

## prints {"mode":"minify"}: code

```
a{font-synthesis-weight:aut3;font-synthesis-style:none;font-synthesis-small-caps:auto}
```

## prints {"mode":"copy"}: code

```
a { font-synthesis-weight: aut3; font-synthesis-style: none; font-synthesis-small-caps: auto; }
```
