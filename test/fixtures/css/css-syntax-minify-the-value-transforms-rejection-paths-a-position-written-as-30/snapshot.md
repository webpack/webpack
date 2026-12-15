## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] ident[27,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="background-position" name[2,21] value[22,32]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,32] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left right;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:left right}
```

## prints {"mode":"copy"}: code

```
a{background-position:left right}
```
