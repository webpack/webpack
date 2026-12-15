## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="em" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="-"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Dimension[15,18] name="em" value=2 integer name[16,18] value[15,16]
        value[5]: Whitespace[18,19] value=" "
        value[6]: Delim[19,20] value="+"
        value[7]: Whitespace[20,21] value=" "
        value[8]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1em - 2em + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(-1em + 1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1em - 2em + 1px)}
```
