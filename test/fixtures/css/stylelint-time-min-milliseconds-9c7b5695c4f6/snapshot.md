## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,31] colon[31,32] whitespace[32,33] dimension[33,39|33,38|38,39]number semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="-webkit-transition-duration" name[4,31] value[33,39]
      value: Dimension[33,39] name="s" value=0.009 name[38,39] value[33,38]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-duration: 0.009s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-duration:9ms}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-duration: 0.009s; }
```
