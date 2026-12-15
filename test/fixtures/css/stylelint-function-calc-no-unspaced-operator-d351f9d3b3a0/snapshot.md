## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,18|14,16|16,18]integer delim[18,19] function[19,23|19,22] ident[23,28] comma[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer whitespace[34,35] dimension[35,39|35,37|37,39]integer right-parenthesis[39,40] right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="top" name[4,7] value[9,41]
      value: Function[9,41] name="calc" name[9,13]
        value[0]: Dimension[14,18] name="px" value=10 integer name[16,18] value[14,16]
        value[1]: Delim[18,19] value="*"
        value[2]: Function[19,40] name="var" name[19,22]
          value[0]: Ident[23,28] value="--foo"
          value[1]: Comma[28,29] value=","
          value[2]: Whitespace[29,30] value=" "
          value[3]: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
          value[4]: Whitespace[34,35] value=" "
          value[5]: Dimension[35,39] name="px" value=20 integer name[37,39] value[35,37]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(10px * var(--foo, 10px 20px));
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(10px*var(--foo,10px 20px))}
```

## prints {"mode":"copy"}: code

```
a { top: calc(10px*var(--foo, 10px 20px)); }
```
