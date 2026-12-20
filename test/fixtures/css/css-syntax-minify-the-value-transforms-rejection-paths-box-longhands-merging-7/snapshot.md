## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,24] semicolon[24,25] ident[25,44] colon[44,45] ident[45,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="animation" name[2,11] value[12,24]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,24] value="reverse"
    declarations[1]: Declaration[25,54] name="animation-direction" name[25,44] value[45,54]
      value: Ident[45,54] value="alternate"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s reverse;
  animation-direction: alternate;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s alternate}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s reverse;animation-direction:alternate}
```
