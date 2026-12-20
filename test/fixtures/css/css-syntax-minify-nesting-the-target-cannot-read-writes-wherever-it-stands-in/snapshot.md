## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] colon[13,14] ident[14,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,31] block[19,31]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Ident[14,19] value="hover"
      declarations: Declaration[20,30] name="color" name[20,25] value[26,30]
        value: Ident[26,30] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  &:hover {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:hover{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}a:hover{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red;&:hover{color:blue}}
```
