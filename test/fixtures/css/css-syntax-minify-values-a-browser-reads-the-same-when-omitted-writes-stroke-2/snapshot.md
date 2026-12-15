## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] number[19,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="stroke-dasharray" name[2,18] value[19,24]
      value[0]: Number[19,20] value=1 integer value[19,20]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="em" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-dasharray: 1 2em;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-dasharray:1 2em}
```

## prints {"mode":"copy"}: code

```
a{stroke-dasharray:1 2em}
```
