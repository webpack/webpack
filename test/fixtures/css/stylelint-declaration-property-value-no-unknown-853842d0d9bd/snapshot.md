## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="font-size" name[4,13] value[15,30]
      value: Function[15,30] name="calc" name[15,19]
        value[0]: Dimension[20,23] name="em" value=1 integer name[21,23] value[20,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="+"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="px" value=2 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: calc(1em + 2px);
}

```

## prints {"mode":"minify"}: code

```
a{font-size:calc(1em + 2px)}
```

## prints {"mode":"copy"}: code

```
a { font-size: calc(1em + 2px); }
```
