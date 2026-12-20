## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,17] colon[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[10,21] name="_height" name[10,17] value[18,21]
      value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    declarations[1]: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## parses: errors

```
warning[9,10]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  *zoom: 1;
  _height: 1px;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{*zoom:1;_height:1px;color:red}
```

## prints {"mode":"copy"}: code

```
a{*zoom:1;_height:1px;color:red}
```
