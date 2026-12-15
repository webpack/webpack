## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer semicolon[16,17] ident[17,31] colon[31,32] ident[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
    declarations[1]: Declaration[17,33] name="animation-name" name[17,31] value[32,33]
      value: Ident[32,33] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s;
  animation-name: y;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s;animation-name:y}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s;animation-name:y}
```
