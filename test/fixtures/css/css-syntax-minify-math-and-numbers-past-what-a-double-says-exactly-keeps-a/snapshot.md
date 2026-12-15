## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,24|8,22|22,24]number semicolon[24,25] ident[25,31] colon[31,32] dimension[32,45|32,43|43,45]number right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="width" name[2,7] value[8,24]
      value: Dimension[8,24] name="px" value=1.234567e-7 name[22,24] value[8,22]
    declarations[1]: Declaration[25,45] name="height" name[25,31] value[32,45]
      value: Dimension[32,45] name="px" value=1234567.891 name[43,45] value[32,43]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.0000001234567px;
  height: 1234567.891px;
}

```

## prints {"mode":"minify"}: code

```
a{width:.0000001234567px;height:1234567.891px}
```

## prints {"mode":"copy"}: code

```
a{width:.0000001234567px;height:1234567.891px}
```
