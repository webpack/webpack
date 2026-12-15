## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,16] delim[16,17] ident[17,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="property" important name[2,10] value[11,16]
      value: Ident[11,16] value="value"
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
a{property:value!important}
```
