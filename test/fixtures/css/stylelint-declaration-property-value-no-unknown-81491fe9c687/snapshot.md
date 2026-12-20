## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,21|16,20] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="width" name[4,9] value[11,30]
      value: Function[11,30] name="calc" name[11,15]
        value[0]: Function[16,23] name="sqrt" name[16,20]
          value: Number[21,22] value=4 integer value[21,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="*"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(sqrt(4) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:2px}
```

## prints {"mode":"copy"}: code

```
a { width: calc(sqrt(4) * 1px); }
```
