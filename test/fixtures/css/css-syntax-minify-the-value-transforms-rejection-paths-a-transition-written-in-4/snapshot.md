## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] dimension[18,20|18,19|19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="transition" name[2,12] value[13,20]
      value[0]: Ident[13,17] value="ease"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,20] name="s" value=2 integer name[19,20] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: ease 2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:2s}
```

## prints {"mode":"copy"}: code

```
a{transition:ease 2s}
```
