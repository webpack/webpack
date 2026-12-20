## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="-webkit-background-size" name[4,27] value[29,36]
      value[0]: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      value[1]: Whitespace[32,33] value=" "
      value[2]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: 1px 2px; }
```
