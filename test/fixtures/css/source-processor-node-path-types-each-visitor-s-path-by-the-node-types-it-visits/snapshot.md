## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="b" important name[2,3] value[4,5]
      value: Ident[4,5] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c !important;
}

```

## prints {"mode":"minify"}: code

```
a{b:c!important}
```

## prints {"mode":"copy"}: code

```
a{b:c !important}
```
