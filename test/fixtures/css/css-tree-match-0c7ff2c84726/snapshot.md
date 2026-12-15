## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,15] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="p" name[2,3] value[4,29]
      value[0]: Ident[4,8] value="left"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,15] value="length"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,22] value="bottom"
      value[5]: Whitespace[22,23] value=" "
      value[6]: Ident[23,29] value="length"
```

## prints {"mode":"beautify"}: code

```
a {
  p: left length bottom length;
}

```

## prints {"mode":"minify"}: code

```
a{p:left length bottom length}
```

## prints {"mode":"copy"}: code

```
a{p:left length bottom length}
```
