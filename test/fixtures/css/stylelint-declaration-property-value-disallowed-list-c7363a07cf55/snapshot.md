## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,37] colon[37,38] whitespace[38,39] ident[39,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="-webkit-animation-timing-function" name[4,37] value[39,45]
      value: Ident[39,45] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-timing-function: linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-timing-function:linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-timing-function: linear; }
```
