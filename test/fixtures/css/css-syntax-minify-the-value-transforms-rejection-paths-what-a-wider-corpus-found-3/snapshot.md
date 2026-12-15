## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value: Ident[12,16] value="ease"
    declarations[1]: Declaration[17,47] name="animation-timing-function" name[17,42] value[43,47]
      value: Ident[43,47] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: ease;
  animation-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:ease;animation-timing-function:ease}
```

## prints {"mode":"copy"}: code

```
a{animation:ease;animation-timing-function:ease}
```
