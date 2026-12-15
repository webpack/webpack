## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,30|25,28|28,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="transition-duration" name[4,23] value[25,30]
      value: Dimension[25,30] name="ms" value=330 integer name[28,30] value[25,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-duration: 330ms;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:.33s}
```

## prints {"mode":"copy"}: code

```
a { transition-duration: 330ms; }
```
