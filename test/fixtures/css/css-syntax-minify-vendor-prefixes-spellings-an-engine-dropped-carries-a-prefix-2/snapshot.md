## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="columns" name[2,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  columns: 2;
}

```

## prints {"mode":"minify"}: code

```
a{columns:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-columns:2;columns:2}
```

## prints {"mode":"copy"}: code

```
a{columns:2}
```
