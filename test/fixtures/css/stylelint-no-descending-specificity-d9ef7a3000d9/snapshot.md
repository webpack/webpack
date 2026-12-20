## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] delim[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,39] block[24,39]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    prelude[2]: Delim[20,21] value="+"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,23] value="a"
    prelude[5]: Whitespace[23,24] value=" "
    declarations: Declaration[26,36] name="color" name[26,31] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a + a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a+a{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; } a + a { color: red; }
```
