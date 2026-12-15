## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] whitespace[19,20] ident[20,25] delim[25,26] ident[26,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="place-self" important name[2,12] value[13,25]
      value[0]: Ident[13,19] value="center"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,25] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  place-self: center start !important;
}

```

## prints {"mode":"minify"}: code

```
a{place-self:center start!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 45"]}}: code

```
a{align-self:center!important;justify-self:start!important}
```

## prints {"mode":"copy"}: code

```
a{place-self:center start!important}
```
