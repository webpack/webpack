## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,5] colon[5,6] ident[6,7] whitespace[7,9] semicolon[9,10] whitespace[10,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[4,9] name="p" name[4,5] value[6,7]
      value: Ident[6,7] value="v"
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
a{  p:v  ;  }
```
