## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,35|29,34|34,35]number semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="-webkit-animation-delay" name[4,27] value[29,35]
      value: Dimension[29,35] name="s" value=0.006 name[34,35] value[29,34]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-delay: 0.006s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-delay:6ms}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-delay: 0.006s; }
```
