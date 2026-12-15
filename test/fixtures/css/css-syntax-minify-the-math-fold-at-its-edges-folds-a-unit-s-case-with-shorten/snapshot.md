## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer semicolon[11,12] ident[12,18] colon[18,19] dimension[19,21|19,20|20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="PX" value=1 integer name[9,11] value[8,9]
    declarations[1]: Declaration[12,21] name="height" name[12,18] value[19,21]
      value: Dimension[19,21] name="Q" value=1 integer name[20,21] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px;
  height: 1Q;
}

```

## prints {"mode":"minify"}: code

```
a{width:1px;height:1Q}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
a{width:1px;height:1Q}
```

## prints {"mode":"copy"}: code

```
a{width:1PX;height:1Q}
```
