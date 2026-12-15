## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,21] whitespace[21,22] ident[22,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="margin" name[2,8] value[9,34]
      value[0]: Ident[9,21] value="revert-layer"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,34] value="revert-layer"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: revert-layer revert-layer;
}

```

## prints {"mode":"minify"}: code

```
a{margin:revert-layer revert-layer}
```

## prints {"mode":"copy"}: code

```
a{margin:revert-layer revert-layer}
```
