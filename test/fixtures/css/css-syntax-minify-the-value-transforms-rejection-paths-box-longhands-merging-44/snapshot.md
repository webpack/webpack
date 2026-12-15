## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,35] colon[35,36] dimension[36,38|36,37|37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value: Ident[12,16] value="none"
    declarations[1]: Declaration[17,38] name="animation-duration" name[17,35] value[36,38]
      value: Dimension[36,38] name="s" value=1 integer name[37,38] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: none;
  animation-duration: 1s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:none;animation-duration:1s}
```

## prints {"mode":"copy"}: code

```
a{animation:none;animation-duration:1s}
```
