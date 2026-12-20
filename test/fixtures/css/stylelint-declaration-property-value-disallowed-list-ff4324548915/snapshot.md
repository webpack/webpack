## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] ident[31,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="animation-timing-function" name[4,29] value[31,37]
      value: Ident[31,37] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timing-function: linear;
}

```

## prints {"mode":"minify"}: code

```
a{animation-timing-function:linear}
```

## prints {"mode":"copy"}: code

```
a { animation-timing-function: linear; }
```
