## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer semicolon[16,17] ident[17,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
    declarations[1]: Declaration[17,40] name="animation-direction" name[17,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s;
  animation-direction: red;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s;animation-direction:red}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s;animation-direction:red}
```
