## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,32] whitespace[32,33] dimension[33,37|33,34|34,37]integer comma[37,38] ident[38,41] whitespace[41,42] percentage[42,44|42,43]integer comma[44,45] ident[45,48] whitespace[48,49] percentage[49,52|49,51]integer right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="background" name[2,12] value[13,53]
      value: Function[13,53] name="conic-gradient" name[13,27]
        value[0]: Ident[28,32] value="from"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,37] name="deg" value=0 integer name[34,37] value[33,34]
        value[3]: Comma[37,38] value=","
        value[4]: Ident[38,41] value="red"
        value[5]: Whitespace[41,42] value=" "
        value[6]: Percentage[42,44] value=0 integer value[42,43]
        value[7]: Comma[44,45] value=","
        value[8]: Ident[45,48] value="red"
        value[9]: Whitespace[48,49] value=" "
        value[10]: Percentage[49,52] value=50 integer value[49,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(from 0deg, red 0%, red 50%);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(from 0deg,red 0% 50%)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(from 0deg,red 0%,red 50%)}
```
