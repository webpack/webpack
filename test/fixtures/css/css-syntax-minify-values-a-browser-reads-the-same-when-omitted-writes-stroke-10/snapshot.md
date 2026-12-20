## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] percentage[26,28|26,27]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="stroke-width" name[2,14] value[15,29]
      value: Function[15,29] name="calc" name[15,19]
        value[0]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="+"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Percentage[26,28] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-width: calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{stroke-width:calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{stroke-width:calc(1px + 1%)}
```
