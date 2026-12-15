## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,19] semicolon[19,20] ident[20,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="position" name[2,10] value[11,19]
      value: Ident[11,19] value="ABSOLUTE"
    declarations[1]: Declaration[20,30] name="float" name[20,25] value[26,30]
      value: Ident[26,30] value="LEFT"
```

## prints {"mode":"beautify"}: code

```
a {
  position: absolute;
  float: left;
}

```

## prints {"mode":"minify"}: code

```
a{float:left;position:absolute}
```

## prints {"mode":"copy"}: code

```
a{position:ABSOLUTE;float:LEFT}
```
