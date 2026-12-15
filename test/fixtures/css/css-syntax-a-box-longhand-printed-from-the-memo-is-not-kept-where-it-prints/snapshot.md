## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] semicolon[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,36] colon[36,37] semicolon[37,38] ident[38,43] colon[43,44] ident[44,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="margin-top" name[2,12]
    declarations[1]: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
  rules[1]: QualifiedRule[24,49] block[25,49]
    prelude: Ident[24,25] value="b"
    declarations[0]: Declaration[26,37] name="margin-top" name[26,36]
    declarations[1]: Declaration[38,48] name="color" name[38,43] value[44,48]
      value: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: ;
  color: red;
}
b {
  margin-top: ;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:blue}
```

## prints {"mode":"copy"}: code

```
a{margin-top:;color:red}b{margin-top:;color:blue}
```
