## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,18] whitespace[18,19] dimension[19,21|19,20|20,21]integer whitespace[21,22] ident[22,30] semicolon[30,31] ident[31,46] colon[46,47] dimension[47,50|47,49|49,50]number right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,30] name="animation" name[2,11] value[12,30]
      value[0]: Ident[12,18] value="loader"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,21] name="s" value=1 integer name[20,21] value[19,20]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,30] value="infinite"
    declarations[1]: Declaration[31,50] name="animation-delay" name[31,46] value[47,50]
      value: Dimension[47,50] name="s" value=0.3 name[49,50] value[47,49]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: loader 1s infinite;
  animation-delay: 0.3s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:loader 1s infinite.3s}
```

## prints {"mode":"copy"}: code

```
a{animation:loader 1s infinite;animation-delay:.3s}
```
