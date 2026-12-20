## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] ident[39,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,58] ident[58,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,77] ident[77,78] whitespace[78,79] left-curly-bracket[79,80] whitespace[80,81] ident[81,86] colon[86,87] whitespace[87,88] ident[88,91] semicolon[91,92] whitespace[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: QualifiedRule[20,38] block[23,38]
    prelude[0]: Ident[20,22] value="h1"
    prelude[1]: Whitespace[22,23] value=" "
    declarations: Declaration[25,35] name="color" name[25,30] value[32,35]
      value: Ident[32,35] value="red"
  rules[2]: QualifiedRule[39,57] block[42,57]
    prelude[0]: Ident[39,41] value="h2"
    prelude[1]: Whitespace[41,42] value=" "
    declarations: Declaration[44,54] name="color" name[44,49] value[51,54]
      value: Ident[51,54] value="red"
  rules[3]: QualifiedRule[58,76] block[61,76]
    prelude[0]: Ident[58,60] value="h3"
    prelude[1]: Whitespace[60,61] value=" "
    declarations: Declaration[63,73] name="color" name[63,68] value[70,73]
      value: Ident[70,73] value="red"
  rules[4]: QualifiedRule[77,94] block[79,94]
    prelude[0]: Ident[77,78] value="a"
    prelude[1]: Whitespace[78,79] value=" "
    declarations: Declaration[81,91] name="color" name[81,86] value[88,91]
      value: Ident[88,91] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
h1 {
  color: red;
}
h2 {
  color: red;
}
h3 {
  color: red;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b a,h1,h2,h3{color:red}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } h1 { color: red; } h2 { color: red; } h3 { color: red; } a { color: red; }
```
