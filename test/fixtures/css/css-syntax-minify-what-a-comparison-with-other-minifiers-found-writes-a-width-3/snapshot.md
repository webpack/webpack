## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer delim[16,17] left-parenthesis[17,18] number[18,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] right-parenthesis[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="width" name[2,7] value[8,32]
      value: Function[8,32] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Delim[16,17] value="*"
        value[2]: SimpleBlock[17,31] value="("
          value[0]: Number[18,19] value=1 integer value[18,19]
          value[1]: Whitespace[19,20] value=" "
          value[2]: Delim[20,21] value="-"
          value[3]: Whitespace[21,22] value=" "
          value[4]: Function[22,30] name="var" name[22,25]
            value: Ident[26,29] value="--r"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1px * (1 - var(--r)));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1px*(1 - var(--r)))}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1px*(1 - var(--r)))}
```
