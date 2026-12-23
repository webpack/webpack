## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer percentage[25,28|25,27]integer comma[28,29] function[29,34|29,33] dimension[34,37|34,35|35,37]integer whitespace[37,38] delim[38,39] whitespace[39,40] percentage[40,42|40,41]integer right-parenthesis[42,43] percentage[43,46|43,45]integer right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="background-position" name[2,21] value[22,46]
      value[0]: Percentage[22,25] value=10 integer value[22,24]
      value[1]: Percentage[25,28] value=50 integer value[25,27]
      value[2]: Comma[28,29] value=","
      value[3]: Function[29,43] name="calc" name[29,33]
        value[0]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Delim[38,39] value="+"
        value[3]: Whitespace[39,40] value=" "
        value[4]: Percentage[40,42] value=1 integer value[40,41]
      value[4]: Percentage[43,46] value=50 integer value[43,45]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    10% 50%,
    calc(1px + 1%)50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10%50%,calc(1px + 1%)50%}
```

## prints {"mode":"copy"}: code

```
a{background-position:10%50%,calc(1px + 1%)50%}
```
