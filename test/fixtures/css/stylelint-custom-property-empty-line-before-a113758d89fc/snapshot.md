## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,16] ident[16,29] colon[29,30] whitespace[30,31] ident[31,36] semicolon[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,13] name="top" name[4,7] value[9,13]
      value: Dimension[9,13] name="px" value=10 integer name[11,13] value[9,11]
    declarations[1]: Declaration[16,36] name="--custom-prop" name[16,29] value[31,36]
      value: Ident[31,36] value="value"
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
