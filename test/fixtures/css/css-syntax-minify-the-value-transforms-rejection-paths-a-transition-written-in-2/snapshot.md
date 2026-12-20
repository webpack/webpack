## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,15|13,14|14,15]integer whitespace[15,16] ident[16,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="transition" name[2,12] value[13,23]
      value[0]: Dimension[13,15] name="s" value=2 integer name[14,15] value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,23] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: 2s opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 2s}
```

## prints {"mode":"copy"}: code

```
a{transition:2s opacity}
```
