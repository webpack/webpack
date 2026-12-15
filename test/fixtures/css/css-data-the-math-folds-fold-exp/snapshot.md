## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] function[13,17|13,16] number[17,18]integer right-parenthesis[18,19] delim[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="width" name[2,7] value[8,24]
      value: Function[8,24] name="calc" name[8,12]
        value[0]: Function[13,19] name="exp" name[13,16]
          value: Number[17,18] value=0 integer value[17,18]
        value[1]: Delim[19,20] value="*"
        value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(exp(0) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}
```

## prints {"mode":"copy"}: code

```
a{width:calc(exp(0)*1px)}
```
