## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="animation" name[2,11] value[12,25]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,25] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s infinite;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s infinite}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s infinite}
```
