## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,18|14,17] ident[18,23] right-parenthesis[23,24] whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="top" name[4,7] value[9,32]
      value: Function[9,32] name="calc" name[9,13]
        value[0]: Function[14,24] name="env" name[14,17]
          value: Ident[18,23] value="--foo"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Delim[25,26] value="+"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(env(--foo) + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(env(--foo) + 10px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(env(--foo) + 10px); }
```
