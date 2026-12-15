## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,13] right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] semicolon[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="color" name[2,7] value[8,13]
      value: Ident[8,13] value="green"
  rules[1]: QualifiedRule[14,37] block[15,37]
    prelude: Ident[14,15] value="a"
    declarations[0]: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Ident[22,26] value="blue"
    declarations[1]: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: green;
}
a {
  color: blue;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:green}a{color:blue;color:red}
```
