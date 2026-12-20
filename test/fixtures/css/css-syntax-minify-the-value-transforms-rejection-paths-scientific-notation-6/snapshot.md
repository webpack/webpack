## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,22|17,20|20,22]number right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="transition" name[2,12] value[13,22]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,22] name="ms" value=1000 name[20,22] value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 1e3ms;
}

```

## prints {"mode":"minify"}: code

```
a{transition:1s}
```

## prints {"mode":"copy"}: code

```
a{transition:all 1e3ms}
```
