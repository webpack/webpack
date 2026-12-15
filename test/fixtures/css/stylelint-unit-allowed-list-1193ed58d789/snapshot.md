## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,31] colon[31,32] whitespace[32,33] dimension[33,38|33,35|35,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="-moz-border-radius-topright" name[4,31] value[33,38]
      value: Dimension[33,38] name="rem" value=40 integer name[35,38] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-border-radius-topright: 40rem;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-border-radius-topright:40rem}
```

## prints {"mode":"copy"}: code

```
a { -moz-border-radius-topright: 40rem; }
```
