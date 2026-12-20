## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,18|14,16|16,18]integer delim[18,19] percentage[19,21|19,20]integer delim[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="top" name[4,7] value[9,24]
      value: Function[9,24] name="calc" name[9,13]
        value[0]: Dimension[14,18] name="px" value=10 integer name[16,18] value[14,16]
        value[1]: Delim[18,19] value="*"
        value[2]: Percentage[19,21] value=2 integer value[19,20]
        value[3]: Delim[21,22] value="*"
        value[4]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(10px * 2% * 2);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(10px*2%*2)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(10px*2%*2); }
```
