## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,12|9,11]integer whitespace[12,13] delim[13,14] whitespace[14,15] number[15,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Percentage[9,12] value=50 integer value[9,11]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="*"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Number[15,16] value=2 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(50% * 2);
}

```

## prints {"mode":"minify"}: code

```
a{p:100%}
```

## prints {"mode":"copy"}: code

```
a{p:calc(50% * 2)}
```
