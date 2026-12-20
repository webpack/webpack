## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] semicolon[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="p" name[2,3] value[4,5]
      value: Ident[4,5] value="v"
```

## prints {"mode":"beautify"}: code

```
a {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
a{p:v}
```

## prints {"mode":"copy"}: code

```
a{p:v;}
```
