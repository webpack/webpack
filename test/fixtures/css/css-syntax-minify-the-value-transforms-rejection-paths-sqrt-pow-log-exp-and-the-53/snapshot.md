## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] dimension[13,19|13,16|16,19]integer right-parenthesis[19,20] delim[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Function[9,20] name="cos" name[9,12]
          value: Dimension[13,19] name="deg" value=180 integer name[16,19] value[13,16]
        value[1]: Delim[20,21] value="*"
        value[2]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(cos(180deg) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(-1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(cos(180deg)*1px)}
```
