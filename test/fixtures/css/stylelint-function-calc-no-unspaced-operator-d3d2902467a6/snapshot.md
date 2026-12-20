## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,18|14,16|16,18]integer delim[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="top" name[4,7] value[9,30]
      value: Function[9,30] name="calc" name[9,13]
        value[0]: Dimension[14,18] name="px" value=10 integer name[16,18] value[14,16]
        value[1]: Delim[18,19] value="/"
        value[2]: Function[19,29] name="var" name[19,22]
          value: Ident[23,28] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(10px / var(--foo));
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(10px/var(--foo))}
```

## prints {"mode":"copy"}: code

```
a { top: calc(10px/var(--foo)); }
```
