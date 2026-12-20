## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,45] colon[45,46] whitespace[46,47] ident[47,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,35] block[20,35]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,19] value="-moz-focus-inner"
    prelude[4]: Whitespace[19,20] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
  rules[1]: QualifiedRule[36,53] block[38,53]
    prelude[0]: Ident[36,37] value="p"
    prelude[1]: Whitespace[37,38] value=" "
    declarations: Declaration[40,50] name="color" name[40,45] value[47,50]
      value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
p::-moz-focus-inner {
  color: red;
}
p {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p::-moz-focus-inner{color:red}p{color:red}
```

## prints {"mode":"copy"}: code

```
p::-moz-focus-inner { color: red; } p { color: red; }
```
