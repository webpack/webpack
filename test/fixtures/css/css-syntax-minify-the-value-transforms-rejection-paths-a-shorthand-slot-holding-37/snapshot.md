## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,19|17,18|18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="transition" name[2,12] value[13,19]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,19] name="s" value=0 integer name[18,19] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:all}
```

## prints {"mode":"copy"}: code

```
a{transition:all 0s}
```
