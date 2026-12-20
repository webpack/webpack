## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,30] whitespace[30,31] dimension[31,33|31,32|32,33]integer whitespace[33,34] ident[34,40] semicolon[40,41] ident[41,66] colon[66,67] ident[67,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,40] name="animation" name[2,11] value[12,40]
      value[0]: Ident[12,30] value="placeholderShimmer"
      value[1]: Whitespace[30,31] value=" "
      value[2]: Dimension[31,33] name="s" value=2 integer name[32,33] value[31,32]
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,40] value="linear"
    declarations[1]: Declaration[41,75] name="animation-iteration-count" name[41,66] value[67,75]
      value: Ident[67,75] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: placeholderShimmer 2s linear;
  animation-iteration-count: infinite;
}

```

## prints {"mode":"minify"}: code

```
a{animation:placeholderShimmer 2s linear infinite}
```

## prints {"mode":"copy"}: code

```
a{animation:placeholderShimmer 2s linear;animation-iteration-count:infinite}
```
