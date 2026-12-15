## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,27] block[13,27]
    prelude: Ident[12,13] value="i"
    declarations: Declaration[14,26] name="margin-top" name[14,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
  rules[2]: QualifiedRule[27,39] block[28,39]
    prelude: Ident[27,28] value="b"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
i {
  margin-top: 0;
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}i{margin-top:0}b{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}i{margin-top:0}b{color:red}
```
