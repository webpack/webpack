## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="-moz-border-radius-topright" name[4,31] value[33,37]
      value: Dimension[33,37] name="px" value=40 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-border-radius-topright: 40px;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-border-radius-topright:40px}
```

## prints {"mode":"copy"}: code

```
a { -moz-border-radius-topright: 40px; }
```
