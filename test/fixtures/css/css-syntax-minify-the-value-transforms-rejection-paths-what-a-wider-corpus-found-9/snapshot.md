## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,23] semicolon[23,24] ident[24,49] colon[49,50] ident[50,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="animation" name[2,11] value[12,23]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,23] value="linear"
    declarations[1]: Declaration[24,54] name="animation-timing-function" name[24,49] value[50,54]
      value: Ident[50,54] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s linear;
  animation-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s linear;animation-timing-function:ease}
```
