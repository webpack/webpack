## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0}
```

## prints {"mode":"copy"}: code

```
a{margin:0}
```
