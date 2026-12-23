## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer delim[23,24] dimension[24,27|24,25|25,27]integer dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="top" name[4,7] value[9,32]
      value: Function[9,32] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="+"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
        value[5]: Delim[23,24] value="*"
        value[6]: Dimension[24,27] name="px" value=3 integer name[25,27] value[24,25]
        value[7]: Dimension[27,31] name="px" value=4 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px + 2px*3px +4px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(1px + 2px*3px 4px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(1px + 2px*3px+4px); }
```
