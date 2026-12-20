## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,15] whitespace[15,16] ident[16,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value[0]: Ident[4,8] value="left"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,15] value="length"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,21] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  p: left length right;
}

```

## prints {"mode":"minify"}: code

```
a{p:left length right}
```

## prints {"mode":"copy"}: code

```
a{p:left length right}
```
