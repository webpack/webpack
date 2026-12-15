## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,18] ident[18,31] colon[31,32] whitespace[32,33] ident[33,38] semicolon[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,13] name="top" name[4,7] value[9,13]
      value: Dimension[9,13] name="px" value=10 integer name[11,13] value[9,11]
    declarations[1]: Declaration[18,38] name="--custom-prop" name[18,31] value[33,38]
      value: Ident[33,38] value="value"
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
"a{\n top: 10px;\n\r\n --custom-prop: value;}"
```
