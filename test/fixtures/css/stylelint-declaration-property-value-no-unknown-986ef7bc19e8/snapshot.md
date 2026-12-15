## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] function[17,21|17,20] ident[21,31] right-parenthesis[31,32] whitespace[32,33] delim[33,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="height" name[4,10] value[12,40]
      value: Function[12,40] name="calc" name[12,16]
        value[0]: Function[17,32] name="env" name[17,20]
          value: Ident[21,31] value="--some-var"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Delim[33,34] value="+"
        value[3]: Whitespace[34,35] value=" "
        value[4]: Dimension[35,39] name="px" value=10 integer name[37,39] value[35,37]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(env(--some-var) + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc(env(--some-var) + 10px)}
```

## prints {"mode":"copy"}: code

```
a { height: calc(env(--some-var) + 10px); }
```
