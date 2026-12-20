## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer delim[16,17] function[17,22|17,21] number[22,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] function[26,30|26,29] ident[30,33] right-parenthesis[33,34] right-parenthesis[34,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="width" name[2,7] value[8,36]
      value: Function[8,36] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Delim[16,17] value="*"
        value[2]: Function[17,35] name="calc" name[17,21]
          value[0]: Number[22,23] value=1 integer value[22,23]
          value[1]: Whitespace[23,24] value=" "
          value[2]: Delim[24,25] value="-"
          value[3]: Whitespace[25,26] value=" "
          value[4]: Function[26,34] name="var" name[26,29]
            value: Ident[30,33] value="--r"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1px * calc(1 - var(--r)));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1px*(1 - var(--r)))}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1px*calc(1 - var(--r)))}
```
