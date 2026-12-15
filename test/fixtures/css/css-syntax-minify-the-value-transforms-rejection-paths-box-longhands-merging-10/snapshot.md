## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,23] semicolon[23,24] ident[24,49] colon[49,50] ident[50,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="animation" name[2,11] value[12,23]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=2 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,23] value="linear"
    declarations[1]: Declaration[24,58] name="animation-iteration-count" name[24,49] value[50,58]
      value: Ident[50,58] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 2s linear;
  animation-iteration-count: infinite;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 2s linear infinite}
```

## prints {"mode":"copy"}: code

```
a{animation:x 2s linear;animation-iteration-count:infinite}
```
