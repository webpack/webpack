## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] whitespace[11,12] ident[12,17] whitespace[17,18] delim[18,19] ident[19,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="property" important name[2,10] value[12,17]
      value: Ident[12,17] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  property: value !important;
}

```

## prints {"mode":"minify"}: code

```
a{property:value!important}
```

## prints {"mode":"copy"}: code

```
a{property: value !important}
```
