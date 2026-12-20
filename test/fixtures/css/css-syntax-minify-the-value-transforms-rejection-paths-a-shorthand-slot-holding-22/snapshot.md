## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,15] whitespace[15,16] ident[16,20] whitespace[20,21] ident[21,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="flex-flow" name[2,11] value[12,28]
      value[0]: Ident[12,15] value="row"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="wrap"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,28] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-flow: row wrap balance;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:wrap balance}
```

## prints {"mode":"copy"}: code

```
a{flex-flow:row wrap balance}
```
