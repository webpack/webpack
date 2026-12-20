## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,4] name="p" name[2,3]
```

## prints {"mode":"beautify"}: code

```
a {
  p: ;
}

```

## prints {"mode":"copy"}: code

```
a{p:}
```
