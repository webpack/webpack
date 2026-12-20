## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,18|4,15|15,18]number right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Dimension[4,18] name="deg" value=33.33333333 name[15,18] value[4,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 33.33333333deg;
}

```

## prints {"mode":"minify"}: code

```
a{x:33.33333333deg}
```

## prints {"mode":"copy"}: code

```
a{x:33.33333333deg}
```
