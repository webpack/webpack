## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="-webkit-animation" name[2,19] value[20,32]
      value[0]: Ident[20,24] value="fade"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,27] name="s" value=3 integer name[26,27] value[25,26]
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,32] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: fade 3s ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:fade 3s}
```

## prints {"mode":"copy"}: code

```
a{-webkit-animation:fade 3s ease}
```
