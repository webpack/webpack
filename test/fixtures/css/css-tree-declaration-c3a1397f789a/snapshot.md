## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] percentage[23,25|23,24]integer right-parenthesis[25,26] whitespace[26,27] delim[27,28] ident[28,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="property" important name[2,10] value[12,26]
      value: Function[12,26] name="calc" name[12,16]
        value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Percentage[23,25] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  property: calc(1px + 1%) !important;
}

```

## prints {"mode":"minify"}: code

```
a{property:calc(1px + 1%)!important}
```

## prints {"mode":"copy"}: code

```
a{property: calc(1px + 1%) !important}
```
