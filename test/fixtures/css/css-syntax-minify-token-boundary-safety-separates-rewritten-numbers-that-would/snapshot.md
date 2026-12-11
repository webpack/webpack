## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,12]number number[12,14]number right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="margin" name[2,8] value[9,14]
      value[0]: Number[9,12] value=1 value[9,12]
      value[1]: Number[12,14] value=0.5 value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1.0 .5;
}
```

## prints {"mode":"minify"}: code

```
a{margin:1 .5}
```

## prints {"mode":"copy"}: code

```
a{margin:1.0.5}
```
