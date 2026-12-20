## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="border-width" name[2,14] value[15,30]
      value: Function[15,30] name="calc" name[15,19]
        value[0]: Dimension[20,23] name="px" value=0 integer name[21,23] value[20,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="-"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  border-width: calc(0px - 5px);
}

```

## prints {"mode":"minify"}: code

```
a{border-width:calc(-5px)}
```

## prints {"mode":"copy"}: code

```
a{border-width:calc(0px - 5px)}
```
