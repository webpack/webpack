## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value: Ident[6,11] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: white;
}

```

## prints {"mode":"minify"}: code

```
a{--x:white}
```

## prints {"mode":"copy"}: code

```
a{--x:white}
```
