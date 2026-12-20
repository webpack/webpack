## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,8]integer number[8,12]number right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,8] value=12 integer value[5,8]
      value[2]: Number[8,12] value=-0.34 value[8,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+12-0.34;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 12-.34}
```

## prints {"mode":"copy"}: code

```
a{p:u+12-.34}
```
