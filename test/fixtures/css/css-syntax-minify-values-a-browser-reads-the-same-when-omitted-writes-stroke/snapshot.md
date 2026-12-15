## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="stroke-dasharray" name[2,18] value[19,26]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="em" value=2 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-dasharray: 1px 2em;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-dasharray:1 2em}
```

## prints {"mode":"copy"}: code

```
a{stroke-dasharray:1px 2em}
```
