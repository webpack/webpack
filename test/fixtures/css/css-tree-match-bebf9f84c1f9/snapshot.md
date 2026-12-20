## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,11|9,10]integer whitespace[11,12] delim[12,13] whitespace[13,14] percentage[14,16|14,15]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="CALC" name[4,8]
        value[0]: Percentage[9,11] value=1 integer value[9,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Delim[12,13] value="+"
        value[3]: Whitespace[13,14] value=" "
        value[4]: Percentage[14,16] value=2 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1% + 2%);
}

```

## prints {"mode":"minify"}: code

```
a{p:3%}
```

## prints {"mode":"copy"}: code

```
a{p:CALC(1% + 2%)}
```
