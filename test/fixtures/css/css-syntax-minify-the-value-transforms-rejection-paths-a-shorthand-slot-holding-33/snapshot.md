## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number whitespace[20,21] ident[21,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transition" name[2,12] value[13,35]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.5 name[19,20] value[17,19]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,35] value="allow-discrete"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0.5s allow-discrete;
}

```

## prints {"mode":"minify"}: code

```
a{transition:.5s allow-discrete}
```

## prints {"mode":"copy"}: code

```
a{transition:all .5s allow-discrete}
```
