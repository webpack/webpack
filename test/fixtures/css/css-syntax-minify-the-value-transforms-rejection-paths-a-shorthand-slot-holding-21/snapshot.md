## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,15] whitespace[15,16] ident[16,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="flex-flow" name[2,11] value[12,22]
      value[0]: Ident[12,15] value="row"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,22] value="nowrap"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-flow: row nowrap;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:row}
```

## prints {"mode":"copy"}: code

```
a{flex-flow:row nowrap}
```
