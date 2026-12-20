## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] function[13,18|13,17] number[18,19]integer right-parenthesis[19,20] delim[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="width" name[2,7] value[8,25]
      value: Function[8,25] name="calc" name[8,12]
        value[0]: Function[13,20] name="sqrt" name[13,17]
          value: Number[18,19] value=4 integer value[18,19]
        value[1]: Delim[20,21] value="*"
        value[2]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(sqrt(4) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:2px}
```

## prints {"mode":"copy"}: code

```
a{width:calc(sqrt(4)*1px)}
```
