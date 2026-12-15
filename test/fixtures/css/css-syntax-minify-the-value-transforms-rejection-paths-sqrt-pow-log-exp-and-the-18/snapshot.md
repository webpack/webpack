## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] dimension[13,18|13,15|15,18]integer right-parenthesis[18,19] delim[19,20] dimension[20,25|20,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="calc" name[4,8]
        value[0]: Function[9,19] name="sin" name[9,12]
          value: Dimension[13,18] name="deg" value=45 integer name[15,18] value[13,15]
        value[1]: Delim[19,20] value="*"
        value[2]: Dimension[20,25] name="px" value=100 integer name[23,25] value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(sin(45deg) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:70.71067812px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(sin(45deg)*100px)}
```
