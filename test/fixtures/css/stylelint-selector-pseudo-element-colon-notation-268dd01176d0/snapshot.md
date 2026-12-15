## tokenizes: tokens

```
ident[0,14] colon[14,15] colon[15,16] ident[16,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[23,39]
    prelude[0]: Ident[0,14] value="a:before-none"
    prelude[1]: Colon[14,15] value=":"
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Ident[16,22] value="before"
    prelude[4]: Whitespace[22,23] value=" "
    declarations: Declaration[25,36] name="color" name[25,30] value[32,36]
      value: Ident[32,36] value="pink"
```

## prints {"mode":"beautify"}: code

```
a\:before-none::before {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a\:before-none:before{color:pink}
```

## prints {"mode":"copy"}: code

```
a\:before-none::before { color: pink; }
```
