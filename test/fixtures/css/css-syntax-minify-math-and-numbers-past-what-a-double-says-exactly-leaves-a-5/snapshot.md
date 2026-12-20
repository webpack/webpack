## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,20|13,18|18,20]number delim[20,21] number[21,26]number right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="width" name[2,7] value[8,27]
      value: Function[8,27] name="calc" name[8,12]
        value[0]: Dimension[13,20] name="px" value=1e+300 name[18,20] value[13,18]
        value[1]: Delim[20,21] value="*"
        value[2]: Number[21,26] value=1e+300 value[21,26]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1e300px * 1e300);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1e300px*1e300)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1e300px*1e300)}
```
