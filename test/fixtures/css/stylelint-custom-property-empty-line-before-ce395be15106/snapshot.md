## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,17] ident[17,30] colon[30,31] whitespace[31,32] ident[32,37] semicolon[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,13] name="top" name[4,7] value[9,13]
      value: Dimension[9,13] name="px" value=10 integer name[11,13] value[9,11]
    declarations[1]: Declaration[17,37] name="--custom-prop" name[17,30] value[32,37]
      value: Ident[32,37] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  top: 10px;

  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;top:10px}
```

## prints {"mode":"copy"}: code

```
a{
 top: 10px;

 --custom-prop: value;}
```
