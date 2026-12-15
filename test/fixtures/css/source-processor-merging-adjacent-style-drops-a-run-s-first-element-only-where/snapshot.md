## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[3,15] block[4,15]
    prelude: Ident[3,4] value="b"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
b{color:red}
```

## prints {"mode":"copy"}: code

```
a{}b{color:red}
```
