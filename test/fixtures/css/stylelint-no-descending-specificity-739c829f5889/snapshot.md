## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] colon[8,9] ident[9,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] ident[32,33] colon[33,34] ident[34,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,31] block[16,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,15] value="before"
    prelude[6]: Whitespace[15,16] value=" "
    declarations: Declaration[18,28] name="color" name[18,23] value[25,28]
      value: Ident[25,28] value="red"
  rules[1]: QualifiedRule[32,55] block[40,55]
    prelude[0]: Ident[32,33] value="a"
    prelude[1]: Colon[33,34] value=":"
    prelude[2]: Ident[34,39] value="hover"
    prelude[3]: Whitespace[39,40] value=" "
    declarations: Declaration[42,52] name="color" name[42,47] value[49,52]
      value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover::before {
  color: red;
}
a:hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:hover,a:hover:before{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover::before { color: red; } a:hover { color: red; }
```
