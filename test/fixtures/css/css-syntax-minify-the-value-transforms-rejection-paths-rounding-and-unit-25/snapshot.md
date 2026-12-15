## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,16|4,15]number right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" name[2,3] value[4,16]
      value: Percentage[4,16] value=33.33333333 value[4,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 33.33333333%;
}

```

## prints {"mode":"minify"}: code

```
a{x:33.3333333%}
```

## prints {"mode":"copy"}: code

```
a{x:33.33333333%}
```
