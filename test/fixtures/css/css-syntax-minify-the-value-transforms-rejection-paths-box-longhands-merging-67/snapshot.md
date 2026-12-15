## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] semicolon[13,14] ident[14,29] colon[29,30] dimension[30,32|30,31|31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="animation" name[2,11] value[12,13]
      value: Ident[12,13] value="x"
    declarations[1]: Declaration[14,32] name="animation-delay" name[14,29] value[30,32]
      value: Dimension[30,32] name="s" value=1 integer name[31,32] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x;
  animation-delay: 1s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x;animation-delay:1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x;animation-delay:1s}
```
