## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="transition" name[2,12] value[13,20]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.5 name[19,20] value[17,19]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0.5s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:.5s}
```

## prints {"mode":"copy"}: code

```
a{transition:all .5s}
```
