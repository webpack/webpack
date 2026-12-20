## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] semicolon[13,14] ident[14,32] colon[32,33] dimension[33,35|33,34|34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="animation" name[2,11] value[12,13]
      value: Ident[12,13] value="x"
    declarations[1]: Declaration[14,35] name="animation-duration" name[14,32] value[33,35]
      value: Dimension[33,35] name="s" value=1 integer name[34,35] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x;
  animation-duration: 1s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x;animation-duration:1s}
```
