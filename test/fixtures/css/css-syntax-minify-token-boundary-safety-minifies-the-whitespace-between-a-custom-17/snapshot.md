## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] bad-url[6,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: BadUrl[6,17] value="url( a  b )"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: url( a  b );
}

```

## prints {"mode":"minify"}: code

```
a{--x:url( a  b )}
```

## prints {"mode":"copy"}: code

```
a{--x:url( a  b )}
```
