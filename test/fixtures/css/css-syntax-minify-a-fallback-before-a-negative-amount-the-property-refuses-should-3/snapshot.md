## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,29] colon[29,30] number[30,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="stroke-width" name[2,14] value[15,16]
      value: Number[15,16] value=2 integer value[15,16]
    declarations[1]: Declaration[17,32] name="stroke-width" name[17,29] value[30,32]
      value: Number[30,32] value=-1 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-width: 2;
  stroke-width: -1;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-width:2;stroke-width:-1}
```

## prints {"mode":"copy"}: code

```
a{stroke-width:2;stroke-width:-1}
```
