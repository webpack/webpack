## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,22] name="color" name[12,17] value[18,22]
      value: Ident[18,22] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:blue}
```
