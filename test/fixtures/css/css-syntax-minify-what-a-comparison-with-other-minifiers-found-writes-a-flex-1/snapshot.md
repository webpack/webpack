## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,19] colon[19,20] percentage[20,23|20,22]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="flex" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,23] name="flex-basis" name[9,19] value[20,23]
      value: Percentage[20,23] value=33 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1;
  flex-basis: 33%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:33%}
```

## prints {"mode":"copy"}: code

```
a{flex:1;flex-basis:33%}
```
