## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] dimension[17,19|17,18|18,19]integer semicolon[19,20] ident[20,35] colon[35,36] dimension[36,38|36,37|37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="animation" name[2,11] value[12,19]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,19] name="s" value=2 integer name[18,19] value[17,18]
    declarations[1]: Declaration[20,38] name="animation-delay" name[20,35] value[36,38]
      value: Dimension[36,38] name="s" value=3 integer name[37,38] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s 2s;
  animation-delay: 3s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s 3s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s 2s;animation-delay:3s}
```
