## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,13] delim[13,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="--var" important name[2,7] value[8,13]
      value: Ident[8,13] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: value !important;
}

```

## prints {"mode":"minify"}: code

```
a{--var:value!important}
```

## prints {"mode":"copy"}: code

```
a{--var:value!important}
```
