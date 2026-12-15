## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer semicolon[16,17] ident[17,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
    declarations[1]: Declaration[17,47] name="animation-timing-function" name[17,42] value[43,47]
      value: Ident[43,47] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s;
  animation-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s;animation-timing-function:ease}
```
