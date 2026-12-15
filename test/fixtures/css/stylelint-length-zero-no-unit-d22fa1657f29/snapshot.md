## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,20|15,18|18,20]integer comma[20,21] whitespace[21,22] dimension[22,26|22,23|23,26]integer right-parenthesis[26,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="right" name[4,9] value[11,28]
      value[0]: Function[11,27] name="min" name[11,14]
        value[0]: Dimension[15,20] name="vw" value=100 integer name[18,20] value[15,18]
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Dimension[22,26] name="rem" value=0 integer name[23,26] value[22,23]
      value[1]: RightParenthesis[27,28] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  right: min(100vw, 0rem));
}

```

## prints {"mode":"minify"}: code

```
a{right:min(100vw,0rem))}
```

## prints {"mode":"copy"}: code

```
a { right: min(100vw, 0rem)); }
```
