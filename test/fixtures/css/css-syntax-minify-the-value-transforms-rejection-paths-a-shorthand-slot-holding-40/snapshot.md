## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="transition" name[2,12] value[13,16]
      value: Ident[13,16] value="all"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all;
}

```

## prints {"mode":"minify"}: code

```
a{transition:all}
```

## prints {"mode":"copy"}: code

```
a{transition:all}
```
