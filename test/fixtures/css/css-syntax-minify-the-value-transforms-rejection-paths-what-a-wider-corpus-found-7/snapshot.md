## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] dimension[17,19|17,18|18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="animation" name[2,11] value[12,19]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=0 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,19] name="s" value=2 integer name[18,19] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 0s 2s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 0s 2s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 0s 2s}
```
