## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,29] whitespace[29,30] dimension[30,32|30,31|31,32]integer whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="animation" name[4,13] value[15,37]
      value[0]: Ident[15,29] value="animation-name"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Dimension[30,32] name="s" value=3 integer name[31,32] value[30,31]
      value[3]: Whitespace[32,33] value=" "
      value[4]: Ident[33,37] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: animation-name 3s ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:animation-name 3s}
```

## prints {"mode":"copy"}: code

```
a { animation: animation-name 3s ease; }
```
