## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] colon[25,26] ident[26,31] colon[31,32] colon[32,33] ident[33,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,23] block[8,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,20] name="color" name[10,15] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[24,55] block[40,55]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Ident[26,31] value="hover"
    prelude[3]: Colon[31,32] value=":"
    prelude[4]: Colon[32,33] value=":"
    prelude[5]: Ident[33,39] value="before"
    prelude[6]: Whitespace[39,40] value=" "
    declarations: Declaration[42,52] name="color" name[42,47] value[49,52]
      value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover {
  color: red;
}
a:hover::before {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:hover,a:hover:before{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover { color: red; } a:hover::before { color: red; }
```
