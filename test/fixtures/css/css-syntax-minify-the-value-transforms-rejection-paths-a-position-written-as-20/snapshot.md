## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,23] whitespace[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform-origin" name[2,18] value[19,27]
      value[0]: Ident[19,23] value="left"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,27] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: left top;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:0%0%}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:left top}
```
