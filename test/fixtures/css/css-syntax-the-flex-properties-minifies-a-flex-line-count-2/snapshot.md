## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] number[18,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="flex-line-count" name[2,17] value[18,20]
      value: Number[18,20] value=2 integer value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-line-count: +2;
}

```

## prints {"mode":"minify"}: code

```
a{flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
a{flex-line-count:+2}
```
