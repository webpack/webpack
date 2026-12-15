## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,37] block[22,37]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    prelude[2]: Ident[20,21] value="b"
    prelude[3]: Whitespace[21,22] value=" "
    declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a b{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; } a b { color: red; }
```
