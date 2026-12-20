## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,14|4,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] percentage[20,22|20,21]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value: Function[4,23] name="-MOZ-CALC" name[4,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="+"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Percentage[20,22] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -moz-calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:-moz-calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{p:-MOZ-CALC(1px + 1%)}
```
