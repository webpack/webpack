## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,5] left-square-bracket[5,6] ident[6,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] left-square-bracket[28,29] ident[29,32] right-square-bracket[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,26] block[11,26]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="a"
    prelude[5]: SimpleBlock[5,10] value="["
      value: Ident[6,9] value="foo"
    prelude[6]: Whitespace[10,11] value=" "
    declarations: Declaration[13,23] name="color" name[13,18] value[20,23]
      value: Ident[20,23] value="red"
  rules[1]: QualifiedRule[27,49] block[34,49]
    prelude[0]: Ident[27,28] value="a"
    prelude[1]: SimpleBlock[28,33] value="["
      value: Ident[29,32] value="foo"
    prelude[2]: Whitespace[33,34] value=" "
    declarations: Declaration[36,46] name="color" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
b > a[foo] {
  color: red;
}
a[foo] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a[foo],b>a[foo]{color:red}
```

## prints {"mode":"copy"}: code

```
b > a[foo] { color: red; } a[foo] { color: red; }
```
