## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] percentage[15,17|15,16]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="p" name[2,3] value[4,18]
      value: Function[4,18] name="CALC" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="+"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Percentage[15,17] value=1 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{p:CALC(1px + 1%)}
```
