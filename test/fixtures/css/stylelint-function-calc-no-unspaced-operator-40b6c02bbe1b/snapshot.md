## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,19] delim[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="top" name[4,7] value[9,25]
      value: Function[9,25] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,19] value="  "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px + 2px);
}

```

## prints {"mode":"minify"}: code

```
a{top:3px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(1px  + 2px); }
```
