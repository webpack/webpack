## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] percentage[12,15|12,14]integer percentage[15,17|15,16]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="translate" name[2,11] value[12,17]
      value[0]: Percentage[12,15] value=10 integer value[12,14]
      value[1]: Percentage[15,17] value=0 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 10% 0%;
}

```

## prints {"mode":"minify"}: code

```
a{translate:10%0%}
```

## prints {"mode":"copy"}: code

```
a{translate:10%0%}
```
