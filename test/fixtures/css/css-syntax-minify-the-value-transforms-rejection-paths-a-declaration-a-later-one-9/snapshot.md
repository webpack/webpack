## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,32] colon[32,33] ident[33,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,26] name="background" name[12,22] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[27,37] name="color" name[27,32] value[33,37]
      value: Ident[33,37] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  background: red;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;background:red}
```

## prints {"mode":"copy"}: code

```
a{color:red;background:red;color:blue}
```
