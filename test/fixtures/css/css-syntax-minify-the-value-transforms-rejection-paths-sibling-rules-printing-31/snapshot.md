## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,15] block[13,15]
    prelude: Ident[12,13] value="i"
  rules[2]: QualifiedRule[15,27] block[16,27]
    prelude: Ident[15,16] value="b"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
i {
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}i{}b{color:red}
```
