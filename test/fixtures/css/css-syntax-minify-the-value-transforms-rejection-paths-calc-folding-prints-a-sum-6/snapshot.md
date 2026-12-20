## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="x" name[2,3] value[4,31]
      value: Function[4,31] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="-"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Function[15,30] name="calc" name[15,19]
          value[0]: Dimension[20,23] name="em" value=1 integer name[21,23] value[20,21]
          value[1]: Whitespace[23,24] value=" "
          value[2]: Delim[24,25] value="+"
          value[3]: Whitespace[25,26] value=" "
          value[4]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1px - calc(1em + 1px));
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(0px - 1em)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1px - calc(1em + 1px))}
```
