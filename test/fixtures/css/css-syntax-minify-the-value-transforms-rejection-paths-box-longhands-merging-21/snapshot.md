## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] semicolon[11,12] ident[12,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="flex" name[2,6] value[7,11]
      value: Ident[7,11] value="none"
    declarations[1]: Declaration[12,23] name="flex-grow" name[12,21] value[22,23]
      value: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: none;
  flex-grow: 1;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 0 auto}
```

## prints {"mode":"copy"}: code

```
a{flex:none;flex-grow:1}
```
