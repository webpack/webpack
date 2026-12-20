## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,19|17,18|18,19]integer whitespace[19,20] ident[20,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="transition" name[2,12] value[13,24]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,19] name="s" value=1 integer name[18,19] value[17,18]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,24] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 1s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:1s}
```

## prints {"mode":"copy"}: code

```
a{transition:all 1s ease}
```
