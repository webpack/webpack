## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] dimension[20,25|20,23|23,25]integer comma[25,26] whitespace[26,27] dimension[27,31|27,28|28,31]integer right-parenthesis[31,32] right-parenthesis[32,33] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="right" name[4,9] value[11,34]
      value[0]: Function[11,33] name="calc" name[11,15]
        value: Function[16,32] name="max" name[16,19]
          value[0]: Dimension[20,25] name="vw" value=100 integer name[23,25] value[20,23]
          value[1]: Comma[25,26] value=","
          value[2]: Whitespace[26,27] value=" "
          value[3]: Dimension[27,31] name="rem" value=0 integer name[28,31] value[27,28]
      value[1]: RightParenthesis[33,34] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  right: calc(max(100vw, 0rem)));
}

```

## prints {"mode":"minify"}: code

```
a{right:calc(max(100vw,0rem)))}
```

## prints {"mode":"copy"}: code

```
a { right: calc(max(100vw, 0rem))); }
```
