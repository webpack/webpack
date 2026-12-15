## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,23] semicolon[23,24] ident[24,39] colon[39,40] ident[40,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="text-wrap-mode" name[2,16] value[17,23]
      value: Ident[17,23] value="nowrap"
    declarations[1]: Declaration[24,47] name="text-wrap-style" name[24,39] value[40,47]
      value: Ident[40,47] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  text-wrap-mode: nowrap;
  text-wrap-style: balance;
}

```

## prints {"mode":"minify"}: code

```
a{text-wrap:nowrap balance}
```

## prints {"mode":"copy"}: code

```
a{text-wrap-mode:nowrap;text-wrap-style:balance}
```
