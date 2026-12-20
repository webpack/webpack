## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] left-square-bracket[19,20] ident[20,23] right-square-bracket[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,40] block[25,40]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: SimpleBlock[19,24] value="["
      value: Ident[20,23] value="foo"
    prelude[2]: Whitespace[24,25] value=" "
    declarations: Declaration[27,37] name="color" name[27,32] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a[foo] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a[foo]{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; } a[foo] { color: red; }
```
