## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,5] right-square-bracket[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,22] block[7,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,6] value="["
      value: Ident[2,5] value="foo"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[9,19] name="color" name[9,14] value[16,19]
      value: Ident[16,19] value="red"
  rules[1]: QualifiedRule[23,40] block[25,40]
    prelude[0]: Ident[23,24] value="a"
    prelude[1]: Whitespace[24,25] value=" "
    declarations: Declaration[27,37] name="color" name[27,32] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a[foo] {
  color: red;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a[foo]{color:red}
```

## prints {"mode":"copy"}: code

```
a[foo] { color: red; } a { color: red; }
```
