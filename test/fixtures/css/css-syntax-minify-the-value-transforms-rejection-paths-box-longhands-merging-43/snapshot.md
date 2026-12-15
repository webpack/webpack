## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,21] name="flex-basis" name[9,19] value[20,21]
      value: Number[20,21] value=2 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-basis: 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1;flex-basis:2}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-basis:2}
```
