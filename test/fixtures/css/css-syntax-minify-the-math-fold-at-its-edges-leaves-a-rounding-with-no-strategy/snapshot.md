## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] dimension[14,20|14,18|18,20]number right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="round" name[8,13]
        value: Dimension[14,20] name="px" value=10.5 name[18,20] value[14,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: round(10.5px);
}

```

## prints {"mode":"minify"}: code

```
a{width:round(10.5px)}
```

## prints {"mode":"copy"}: code

```
a{width:round(10.5px)}
```
