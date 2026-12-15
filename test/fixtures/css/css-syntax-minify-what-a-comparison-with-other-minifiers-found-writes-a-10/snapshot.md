## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,23|12,22] function[23,28|23,27] percentage[28,30|28,29]integer whitespace[30,31] delim[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transform" name[2,11] value[12,38]
      value: Function[12,38] name="translateZ" name[12,22]
        value: Function[23,37] name="calc" name[23,27]
          value[0]: Percentage[28,30] value=0 integer value[28,29]
          value[1]: Whitespace[30,31] value=" "
          value[2]: Delim[31,32] value="+"
          value[3]: Whitespace[32,33] value=" "
          value[4]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateZ(calc(0% + 1px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateZ(calc(0% + 1px))}
```

## prints {"mode":"copy"}: code

```
a{transform:translateZ(calc(0% + 1px))}
```
