## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] percentage[13,15|13,14]integer right-parenthesis[15,16] delim[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="calc" name[4,8]
        value[0]: Function[9,16] name="sin" name[9,12]
          value: Percentage[13,15] value=1 integer value[13,14]
        value[1]: Delim[16,17] value="*"
        value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(sin(1%) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(sin(1%)*1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(sin(1%)*1px)}
```
