## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,23|12,22] function[23,28|23,27] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] percentage[34,36|34,35]integer right-parenthesis[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transform" name[2,11] value[12,38]
      value: Function[12,38] name="translateY" name[12,22]
        value: Function[23,37] name="calc" name[23,27]
          value[0]: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Delim[32,33] value="-"
          value[3]: Whitespace[33,34] value=" "
          value[4]: Percentage[34,36] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateY(calc(5px - 0%));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateY(5px)}
```

## prints {"mode":"copy"}: code

```
a{transform:translateY(calc(5px - 0%))}
```
