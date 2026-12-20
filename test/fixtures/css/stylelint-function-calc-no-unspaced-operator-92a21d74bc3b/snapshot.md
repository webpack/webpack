## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer delim[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="top" name[4,7] value[9,23]
      value: Function[9,23] name="CALC" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Delim[17,18] value="+"
        value[2]: Whitespace[18,19] value=" "
        value[3]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(1px+ 2px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(1px+ 2px)}
```

## prints {"mode":"copy"}: code

```
a { top: CALC(1px+ 2px); }
```
