## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] ident[14,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] ident[21,22] comma[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,20] block[5,20]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,5] value=" "
    declarations: Declaration[7,17] name="color" name[7,12] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[21,39] block[24,39]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Comma[22,23] value=","
    prelude[2]: Whitespace[23,24] value=" "
    declarations: Declaration[26,36] name="color" name[26,31] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
b a, {
  color: red;
}
a, {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
,b a{color:red},a{color:red}
```

## prints {"mode":"copy"}: code

```
b a, { color: red; } a, { color: red; }
```
