## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,9]number right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--x" name[2,5] value[6,9]
      value: Number[6,9] value=1000 value[6,9]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1e3;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1e3}
```

## prints {"mode":"copy"}: code

```
a{--x:1e3}
```
