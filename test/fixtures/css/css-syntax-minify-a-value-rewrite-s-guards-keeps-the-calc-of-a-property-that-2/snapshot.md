## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] function[23,28|23,27] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="overflow-clip-margin" name[2,22] value[23,38]
      value: Function[23,38] name="calc" name[23,27]
        value[0]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="+"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Dimension[34,37] name="px" value=3 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-clip-margin: calc(2px + 3px);
}

```

## prints {"mode":"minify"}: code

```
a{overflow-clip-margin:calc(5px)}
```

## prints {"mode":"copy"}: code

```
a{overflow-clip-margin:calc(2px + 3px)}
```
