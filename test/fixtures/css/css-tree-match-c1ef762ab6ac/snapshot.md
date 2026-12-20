## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] ident[11,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value[0]: Ident[4,10] value="paused"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Ident[11,19] value="forwards"
```

## prints {"mode":"beautify"}: code

```
a {
  p: paused forwards;
}

```

## prints {"mode":"minify"}: code

```
a{p:paused forwards}
```

## prints {"mode":"copy"}: code

```
a{p:paused forwards}
```
