## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer delim[17,18] number[18,19]integer dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="top" name[4,7] value[9,24]
      value: Function[9,24] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Delim[17,18] value="/"
        value[2]: Number[18,19] value=2 integer value[18,19]
        value[3]: Dimension[19,23] name="px" value=-3 integer name[21,23] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px/2 -3px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(1px/2-3px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(1px/2-3px); }
```
