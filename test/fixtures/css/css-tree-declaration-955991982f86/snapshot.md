## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] delim[8,9] ident[9,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--var" important name[2,7]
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
a{--var:!important}
```
