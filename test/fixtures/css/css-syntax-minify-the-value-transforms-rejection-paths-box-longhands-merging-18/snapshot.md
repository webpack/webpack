## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,19] colon[19,20] ident[20,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,24] name="flex-basis" name[9,19] value[20,24]
      value: Ident[20,24] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex:auto}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-basis:auto}
```
