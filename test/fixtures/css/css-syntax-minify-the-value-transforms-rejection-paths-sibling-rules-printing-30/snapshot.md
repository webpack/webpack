## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,24] block[13,24]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
  rules[2]: QualifiedRule[24,36] block[25,36]
    prelude: Ident[24,25] value="c"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  color: red;
}
c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b,c{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}b{color:red}c{color:red}
```
