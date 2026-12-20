## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,20] whitespace[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="offset-anchor" name[2,15] value[16,24]
      value[0]: Ident[16,20] value="left"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,24] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  offset-anchor: left top;
}

```

## prints {"mode":"minify"}: code

```
a{offset-anchor:0%0%}
```

## prints {"mode":"copy"}: code

```
a{offset-anchor:left top}
```
