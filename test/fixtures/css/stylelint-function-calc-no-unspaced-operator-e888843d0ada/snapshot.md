## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,18|14,16|16,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="top" name[4,7] value[9,24]
      value: Function[9,24] name="calc" name[9,13]
        value[0]: Dimension[14,18] name="px" value=-1 integer name[16,18] value[14,16]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="*"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,23] value=-1 integer value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(-1px * -1);
}

```

## prints {"mode":"minify"}: code

```
a{top:1px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(-1px * -1); }
```
