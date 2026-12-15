## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="-webkit-background-size" name[4,27] value[29,32]
      value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:1px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: 1px; }
```
