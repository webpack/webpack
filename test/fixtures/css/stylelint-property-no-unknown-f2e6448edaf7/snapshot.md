## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] ident[32,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="-webkit-overflow-scrolling" name[4,30] value[32,36]
      value: Ident[32,36] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-overflow-scrolling: auto;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-overflow-scrolling:auto}
```

## prints {"mode":"copy"}: code

```
a { -webkit-overflow-scrolling: auto; }
```
