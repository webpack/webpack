## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,13|4,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] percentage[19,21|19,20]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Function[4,22] name="-ms-calc" name[4,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Percentage[19,21] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -ms-calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:-ms-calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{p:-ms-calc(1px + 1%)}
```
