## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="transition-property" name[2,21] value[22,25]
      value: Ident[22,25] value="all"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: all;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:all}
```

## prints {"mode":"copy"}: code

```
a{transition-property:all}
```
