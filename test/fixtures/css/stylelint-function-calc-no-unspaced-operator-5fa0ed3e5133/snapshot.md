## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer delim[17,18] number[18,19]integer delim[19,20] number[20,21]integer right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="top" name[4,7] value[9,22]
      value: Function[9,22] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=8 integer name[15,17] value[14,15]
        value[1]: Delim[17,18] value="/"
        value[2]: Number[18,19] value=2 integer value[18,19]
        value[3]: Delim[19,20] value="/"
        value[4]: Number[20,21] value=2 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(8px / 2 / 2);
}

```

## prints {"mode":"minify"}: code

```
a{top:2px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(8px/2/2); }
```
