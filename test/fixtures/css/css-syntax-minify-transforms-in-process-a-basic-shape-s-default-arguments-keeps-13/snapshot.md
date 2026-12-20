## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] percentage[19,22|19,21]integer whitespace[22,23] ident[23,25] whitespace[25,26] percentage[26,29|26,28]integer whitespace[29,30] percentage[30,33|30,32]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="clip-path" name[2,11] value[12,34]
      value: Function[12,34] name="circle" name[12,18]
        value[0]: Percentage[19,22] value=50 integer value[19,21]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Ident[23,25] value="at"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Percentage[26,29] value=50 integer value[26,28]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,33] value=50 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: circle(50% at 50% 50%);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:circle(50% at 50% 50%)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:circle(50% at 50% 50%)}
```
