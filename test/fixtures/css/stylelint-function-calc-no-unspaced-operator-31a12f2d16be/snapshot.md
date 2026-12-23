## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer delim[17,18] dimension[18,21|18,19|19,21]integer dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="top" name[4,7] value[9,26]
      value: Function[9,26] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Delim[17,18] value="*"
        value[2]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
        value[3]: Dimension[21,25] name="px" value=3 integer name[23,25] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px*2px +3px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(1px*2px 3px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(1px*2px+3px); }
```
