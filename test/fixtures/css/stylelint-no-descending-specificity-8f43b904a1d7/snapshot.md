## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,21] block[6,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="+"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="a"
    prelude[5]: Whitespace[5,6] value=" "
    declarations: Declaration[8,18] name="color" name[8,13] value[15,18]
      value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[22,39] block[24,39]
    prelude[0]: Ident[22,23] value="a"
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[26,36] name="color" name[26,31] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a + a {
  color: red;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a+a{color:red}
```

## prints {"mode":"copy"}: code

```
a + a { color: red; } a { color: red; }
```
