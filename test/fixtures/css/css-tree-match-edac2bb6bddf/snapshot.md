## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] delim[7,8] ident[8,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" important name[2,3] value[4,7]
      value: Ident[4,7] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo !important;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo!important}
```

## prints {"mode":"copy"}: code

```
a{p:foo!important}
```
