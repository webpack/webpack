## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,30|24,28|28,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="animation-duration" name[4,22] value[24,30]
      value: Dimension[24,30] name="ms" value=4700 integer name[28,30] value[24,28]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-duration: 4700ms;
}

```

## prints {"mode":"minify"}: code

```
a{animation-duration:4.7s}
```

## prints {"mode":"copy"}: code

```
a { animation-duration: 4700ms; }
```
