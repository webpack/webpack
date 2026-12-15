## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,28] ident[28,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,24] name="--custom-prop" name[4,17] value[19,24]
      value: Ident[19,24] value="value"
    declarations[1]: Declaration[28,37] name="top" name[28,31] value[33,37]
      value: Dimension[33,37] name="px" value=15 integer name[35,37] value[33,35]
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
