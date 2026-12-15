## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,29] ident[29,32] colon[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer semicolon[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,24] name="--custom-prop" name[4,17] value[19,24]
      value: Ident[19,24] value="value"
    declarations[1]: Declaration[29,38] name="top" name[29,32] value[34,38]
      value: Dimension[34,38] name="px" value=15 integer name[36,38] value[34,36]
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
"a{\n --custom-prop: value;\n\r\n top: 15px;}"
```
