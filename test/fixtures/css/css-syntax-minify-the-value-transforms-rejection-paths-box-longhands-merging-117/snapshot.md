## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,31] colon[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] ident[36,50] colon[50,51] dimension[51,54|51,52|52,54]integer semicolon[54,55] ident[55,67] colon[67,68] dimension[68,71|68,69|69,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[1,72]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="padding-top" name[2,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    declarations[1]: Declaration[18,35] name="padding-right" name[18,31] value[32,35]
      value: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
    declarations[2]: Declaration[36,54] name="padding-bottom" name[36,50] value[51,54]
      value: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
    declarations[3]: Declaration[55,71] name="padding-left" name[55,67] value[68,71]
      value: Dimension[68,71] name="px" value=2 integer name[69,71] value[68,69]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-top: 1px;
  padding-right: 2px;
  padding-bottom: 1px;
  padding-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{padding-top:1px;padding-right:2px;padding-bottom:1px;padding-left:2px}
```
