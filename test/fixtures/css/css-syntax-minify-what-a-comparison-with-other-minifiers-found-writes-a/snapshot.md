## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] percentage[27,32|27,31]integer whitespace[32,33] delim[33,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer right-parenthesis[39,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="transform" name[2,11] value[12,41]
      value: Function[12,41] name="translate" name[12,21]
        value: Function[22,40] name="calc" name[22,26]
          value[0]: Percentage[27,32] value=-100 integer value[27,31]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Delim[33,34] value="+"
          value[3]: Whitespace[34,35] value=" "
          value[4]: Dimension[35,39] name="px" value=16 integer name[37,39] value[35,37]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(-100% + 16px));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(calc(-100% + 16px))}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(-100% + 16px))}
```
