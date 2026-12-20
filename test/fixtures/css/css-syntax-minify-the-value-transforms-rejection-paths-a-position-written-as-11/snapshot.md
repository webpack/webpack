## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,27] whitespace[27,28] ident[28,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="background-position" name[2,21] value[22,34]
      value[0]: Ident[22,27] value="right"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,34] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: right bottom;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:right bottom}
```
