## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] whitespace[11,12] left-square-bracket[12,13] whitespace[13,14] ident[14,19] whitespace[19,20] right-square-bracket[20,21] whitespace[21,22] delim[22,23] ident[23,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="property" important name[2,10] value[12,21]
      value: SimpleBlock[12,21] value="["
        value[0]: Whitespace[13,14] value=" "
        value[1]: Ident[14,19] value="value"
        value[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  property: [value] !important;
}

```

## prints {"mode":"minify"}: code

```
a{property:[value]!important}
```

## prints {"mode":"copy"}: code

```
a{property: [ value ] !important}
```
