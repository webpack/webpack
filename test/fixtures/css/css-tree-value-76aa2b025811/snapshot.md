## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,8]integer number[8,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,8] value=12 integer value[5,8]
      value[2]: Number[8,11] value=22 integer value[8,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+12+22;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 12 22}
```

## prints {"mode":"copy"}: code

```
a{p:u+12+22}
```
