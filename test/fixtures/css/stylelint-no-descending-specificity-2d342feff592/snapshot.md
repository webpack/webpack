## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: QualifiedRule[20,37] block[22,37]
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Whitespace[21,22] value=" "
    declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b a{color:red}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } a { color: red; }
```
