## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,29] name="color" name[12,17] value[18,29]
      value: Ident[18,29] value="not-a-color"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: not-a-color;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:not-a-color}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:not-a-color}
```
