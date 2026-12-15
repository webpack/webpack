## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer whitespace[25,26] percentage[26,29|26,28]integer comma[29,30] function[30,35|30,34] dimension[35,38|35,36|36,38]integer whitespace[38,39] delim[39,40] whitespace[40,41] percentage[41,43|41,42]integer right-parenthesis[43,44] whitespace[44,45] percentage[45,48|45,47]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="background-position" name[2,21] value[22,48]
      value[0]: Percentage[22,25] value=10 integer value[22,24]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,29] value=50 integer value[26,28]
      value[3]: Comma[29,30] value=","
      value[4]: Function[30,44] name="calc" name[30,34]
        value[0]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
        value[1]: Whitespace[38,39] value=" "
        value[2]: Delim[39,40] value="+"
        value[3]: Whitespace[40,41] value=" "
        value[4]: Percentage[41,43] value=1 integer value[41,42]
      value[5]: Whitespace[44,45] value=" "
      value[6]: Percentage[45,48] value=50 integer value[45,47]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    10% 50%,
    calc(1px + 1%) 50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10%50%,calc(1px + 1%)50%}
```

## prints {"mode":"copy"}: code

```
a{background-position:10% 50%,calc(1px + 1%) 50%}
```
