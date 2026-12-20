## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,20|13,18|18,20]number right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="calc" name[8,12]
        value: Dimension[13,20] name="px" value=null name[18,20] value[13,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1e999px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1e999px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1e999px)}
```
