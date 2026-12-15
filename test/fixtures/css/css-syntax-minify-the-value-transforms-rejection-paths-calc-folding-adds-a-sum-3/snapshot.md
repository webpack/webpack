## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,16|9,12|12,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] dimension[19,24|19,21|21,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="calc" name[4,8]
        value[0]: Dimension[9,16] name="grad" value=100 integer name[12,16] value[9,12]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Dimension[19,24] name="deg" value=10 integer name[21,24] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(100grad + 10deg);
}

```

## prints {"mode":"minify"}: code

```
a{x:100deg}
```

## prints {"mode":"copy"}: code

```
a{x:calc(100grad + 10deg)}
```
