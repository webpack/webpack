## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] ident[28,33] semicolon[33,34] ident[34,52] colon[52,53] dimension[53,56|53,54|54,56]integer right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="-webkit-border-before" name[2,23] value[24,33]
      value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,33] value="solid"
    declarations[1]: Declaration[34,56] name="border-right-width" name[34,52] value[53,56]
      value: Dimension[53,56] name="px" value=2 integer name[54,56] value[53,54]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-border-before: 1px solid;
  border-right-width: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-border-before:1px solid;border-right-width:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{-webkit-border-before:1px solid;border-right-width:2px}
```

## prints {"mode":"copy"}: code

```
a{-webkit-border-before:1px solid;border-right-width:2px}
```
