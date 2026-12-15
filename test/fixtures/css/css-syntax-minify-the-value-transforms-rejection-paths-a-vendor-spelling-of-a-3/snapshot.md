## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,26] colon[26,27] ident[27,33] whitespace[33,34] ident[34,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="-webkit-transform-origin" name[2,26] value[27,40]
      value[0]: Ident[27,33] value="center"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Ident[34,40] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform-origin: center bottom;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform-origin:bottom}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transform-origin:center bottom}
```
