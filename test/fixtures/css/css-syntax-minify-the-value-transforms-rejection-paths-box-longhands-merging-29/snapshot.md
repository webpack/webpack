## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,36] colon[36,37] dimension[37,39|37,38|38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="transition" name[2,12] value[13,16]
      value: Ident[13,16] value="all"
    declarations[1]: Declaration[17,39] name="transition-duration" name[17,36] value[37,39]
      value: Dimension[37,39] name="s" value=1 integer name[38,39] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all;
  transition-duration: 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:1s}
```

## prints {"mode":"copy"}: code

```
a{transition:all;transition-duration:1s}
```
