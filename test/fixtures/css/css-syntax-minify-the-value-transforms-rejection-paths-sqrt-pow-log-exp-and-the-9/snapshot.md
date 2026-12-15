## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] dimension[13,19|13,15|15,19]integer right-parenthesis[19,20] delim[20,21] dimension[21,26|21,24|24,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="x" name[2,3] value[4,27]
      value: Function[4,27] name="calc" name[4,8]
        value[0]: Function[9,20] name="cos" name[9,12]
          value: Dimension[13,19] name="grad" value=50 integer name[15,19] value[13,15]
        value[1]: Delim[20,21] value="*"
        value[2]: Dimension[21,26] name="px" value=100 integer name[24,26] value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(cos(50grad) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:70.71067812px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(cos(50grad)*100px)}
```
