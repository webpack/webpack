## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer dimension[21,25|21,23|23,25]integer dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="padding" name[4,11] value[13,30]
      value: Function[13,30] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Dimension[21,25] name="px" value=2 integer name[23,25] value[21,23]
        value[2]: Dimension[25,29] name="px" value=3 integer name[27,29] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px +2px +3px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1px 2px 3px)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px+2px+3px); }
```
