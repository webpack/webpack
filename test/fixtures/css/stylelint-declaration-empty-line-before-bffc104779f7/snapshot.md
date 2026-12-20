## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,27] ident[27,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer semicolon[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,24] name="--custom-prop" name[4,17] value[19,24]
      value: Ident[19,24] value="value"
    declarations[1]: Declaration[27,36] name="top" name[27,30] value[32,36]
      value: Dimension[32,36] name="px" value=15 integer name[34,36] value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;top:15px}
```

## prints {"mode":"copy"}: code

```
a{
 --custom-prop: value;
 top: 15px;}
```
