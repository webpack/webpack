## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,24|13,23] function[24,29|24,28] percentage[29,31|29,30]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,39] name="transform" name[3,12] value[13,39]
      value: Function[13,39] name="translateZ" name[13,23]
        value: Function[24,38] name="calc" name[24,28]
          value[0]: Percentage[29,31] value=0 integer value[29,30]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Delim[32,33] value="+"
          value[3]: Whitespace[33,34] value=" "
          value[4]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
.a {
  transform: translateZ(calc(0% + 1px));
}

```

## prints {"mode":"minify"}: code

```
.a{transform:translateZ(calc(0% + 1px))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{transform:translateZ(calc(0% + 1px))}
```

## prints {"mode":"copy"}: code

```
.a{transform:translateZ(calc(0% + 1px))}
```
