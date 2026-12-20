## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] left-parenthesis[14,15] dimension[15,18|15,16|16,18]integer delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="top" name[4,7] value[9,25]
      value: Function[9,25] name="calc" name[9,13]
        value: SimpleBlock[14,24] value="("
          value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
          value[1]: Delim[18,19] value="+"
          value[2]: Whitespace[19,20] value=" "
          value[3]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc((1px+ 1px));
}

```

## prints {"mode":"minify"}: code

```
a{top:calc((1px+ 1px))}
```

## prints {"mode":"copy"}: code

```
a { top: calc((1px+ 1px)); }
```
