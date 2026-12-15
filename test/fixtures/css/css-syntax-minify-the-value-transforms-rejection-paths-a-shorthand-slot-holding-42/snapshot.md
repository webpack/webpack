## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] dimension[18,21|18,20|20,21]number right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="transition" name[2,12] value[13,21]
      value[0]: Ident[13,17] value="none"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="s" value=0.5 name[20,21] value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: none 0.5s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:none.5s}
```

## prints {"mode":"copy"}: code

```
a{transition:none .5s}
```
