## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer delim[25,26] whitespace[26,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="padding" name[4,11] value[13,28]
      value: Function[13,28] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=2 integer value[24,25]
        value[5]: Delim[25,26] value="-"
        value[6]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px + 2/**/-);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1px + 2/**/-)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px + 2- ); }
```
