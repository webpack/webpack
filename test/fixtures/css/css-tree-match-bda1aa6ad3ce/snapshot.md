## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,10]number right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: Number[4,10] value=123000000000000 value[4,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 123e12;
}

```

## prints {"mode":"minify"}: code

```
a{p:123e12}
```

## prints {"mode":"copy"}: code

```
a{p:123e12}
```
