## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,32] colon[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] ident[37,46] colon[46,47] ident[47,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="order" name[2,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
    declarations[1]: Declaration[10,21] name="flex-grow" name[10,19] value[20,21]
      value: Number[20,21] value=2 integer value[20,21]
    declarations[2]: Declaration[22,36] name="flex-basis" name[22,32] value[33,36]
      value: Dimension[33,36] name="px" value=4 integer name[34,36] value[33,34]
    declarations[3]: Declaration[37,53] name="flex-wrap" name[37,46] value[47,53]
      value: Ident[47,53] value="nowrap"
```

## prints {"mode":"beautify"}: code

```
a {
  order: 1;
  flex-grow: 2;
  flex-basis: 4px;
  flex-wrap: nowrap;
}

```

## prints {"mode":"minify"}: code

```
a{order:1;flex-grow:2;flex-basis:4px;flex-wrap:nowrap}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{-ms-flex-order:1;order:1;-ms-flex-positive:2;flex-grow:2;-ms-flex-preferred-size:4px;flex-basis:4px;-ms-flex-wrap:nowrap;flex-wrap:nowrap}
```

## prints {"mode":"copy"}: code

```
a{order:1;flex-grow:2;flex-basis:4px;flex-wrap:nowrap}
```
