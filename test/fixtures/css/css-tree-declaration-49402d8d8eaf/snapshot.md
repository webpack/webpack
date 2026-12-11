## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] delim[9,10] ident[10,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--var" important name[2,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --var:  !important;
}
```

## prints {"mode":"minify"}: code

```
a{--var:!important}
```

## prints {"mode":"copy"}: code

```
a{--var: !important}
```
