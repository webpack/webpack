## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] ident[21,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="flex-flow" name[2,11] value[12,28]
      value[0]: Ident[12,16] value="wrap"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="row"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,28] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-flow: wrap row balance;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:wrap row balance}
```

## prints {"mode":"copy"}: code

```
a{flex-flow:wrap row balance}
```
