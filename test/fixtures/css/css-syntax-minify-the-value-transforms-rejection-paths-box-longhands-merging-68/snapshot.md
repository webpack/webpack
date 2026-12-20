## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,32] colon[32,33] ident[33,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="text-wrap" name[2,11] value[12,16]
      value: Ident[12,16] value="wrap"
    declarations[1]: Declaration[17,40] name="text-wrap-style" name[17,32] value[33,40]
      value: Ident[33,40] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  text-wrap: wrap;
  text-wrap-style: balance;
}

```

## prints {"mode":"minify"}: code

```
a{text-wrap:wrap;text-wrap-style:balance}
```

## prints {"mode":"copy"}: code

```
a{text-wrap:wrap;text-wrap-style:balance}
```
