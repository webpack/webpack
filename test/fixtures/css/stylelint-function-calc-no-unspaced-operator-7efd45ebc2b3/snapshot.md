## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] left-parenthesis[20,21] number[21,25]number right-parenthesis[25,26] right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="top" name[4,7] value[9,27]
      value: Function[9,27] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="*"
        value[3]: Whitespace[19,20] value=" "
        value[4]: SimpleBlock[20,26] value="("
          value: Number[21,25] value=-0.2 value[21,25]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px * (-0.2));
}

```

## prints {"mode":"minify"}: code

```
a{top:-.2px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(1px * (-0.2)); }
```
