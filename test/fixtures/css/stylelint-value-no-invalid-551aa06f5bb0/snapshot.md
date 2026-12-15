## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] number[14,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="top" name[4,7] value[9,22]
      value: Function[9,22] name="calc" name[9,13]
        value[0]: Number[14,15] value=2 integer value[14,15]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Delim[16,17] value="*"
        value[3]: Whitespace[17,18] value=" "
        value[4]: Dimension[18,21] name="px" value=3 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(2 * 3px);
}

```

## prints {"mode":"minify"}: code

```
a{top:6px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(2 * 3px); }
```
