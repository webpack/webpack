## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,22|16,21] dimension[22,27|22,24|24,27]integer comma[27,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer comma[33,34] whitespace[34,35] dimension[35,39|35,36|36,39]integer right-parenthesis[39,40] right-parenthesis[40,41] right-parenthesis[41,42] right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="right" name[4,9] value[11,43]
      value[0]: Function[11,41] name="calc" name[11,15]
        value: Function[16,40] name="clamp" name[16,21]
          value[0]: Dimension[22,27] name="rem" value=50 integer name[24,27] value[22,24]
          value[1]: Comma[27,28] value=","
          value[2]: Whitespace[28,29] value=" "
          value[3]: Dimension[29,33] name="vw" value=50 integer name[31,33] value[29,31]
          value[4]: Comma[33,34] value=","
          value[5]: Whitespace[34,35] value=" "
          value[6]: Dimension[35,39] name="rem" value=0 integer name[36,39] value[35,36]
      value[1]: RightParenthesis[41,42] value=")"
      value[2]: RightParenthesis[42,43] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  right: calc(clamp(50rem, 50vw, 0rem))));
}

```

## prints {"mode":"minify"}: code

```
a{right:calc(clamp(50rem,50vw,0rem))))}
```

## prints {"mode":"copy"}: code

```
a { right: calc(clamp(50rem, 50vw, 0rem)))); }
```
