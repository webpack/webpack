## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] dimension[17,22|17,19|19,22]integer comma[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer comma[28,29] whitespace[29,30] dimension[30,34|30,31|31,34]integer right-parenthesis[34,35] right-parenthesis[35,36] right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="right" name[4,9] value[11,37]
      value[0]: Function[11,35] name="clamp" name[11,16]
        value[0]: Dimension[17,22] name="rem" value=50 integer name[19,22] value[17,19]
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Dimension[24,28] name="vw" value=50 integer name[26,28] value[24,26]
        value[4]: Comma[28,29] value=","
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,34] name="rem" value=0 integer name[31,34] value[30,31]
      value[1]: RightParenthesis[35,36] value=")"
      value[2]: RightParenthesis[36,37] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  right: clamp(50rem, 50vw, 0rem)));
}

```

## prints {"mode":"minify"}: code

```
a{right:clamp(50rem,50vw,0rem)))}
```

## prints {"mode":"copy"}: code

```
a { right: clamp(50rem, 50vw, 0rem))); }
```
