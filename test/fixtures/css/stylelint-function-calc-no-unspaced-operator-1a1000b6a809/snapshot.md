## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,22|18,19|19,22]integer whitespace[22,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="padding" name[4,11] value[13,30]
      value: Function[13,30] name="calc" name[13,17]
        value[0]: Dimension[18,22] name="rem" value=1 integer name[19,22] value[18,19]
        value[1]: Whitespace[22,24] value="\t "
        value[2]: Delim[24,25] value="+"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="em" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1rem + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1rem + 1em)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1rem	 + 1em); }
```
