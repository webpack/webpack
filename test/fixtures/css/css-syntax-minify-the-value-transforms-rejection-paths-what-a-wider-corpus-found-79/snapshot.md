## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] number[19,21]integer delim[21,22] number[22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="line-height" name[2,13] value[14,25]
      value: Function[14,25] name="calc" name[14,18]
        value[0]: Number[19,21] value=20 integer value[19,21]
        value[1]: Delim[21,22] value="/"
        value[2]: Number[22,24] value=14 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: calc(20 / 14);
}

```

## prints {"mode":"minify"}: code

```
a{line-height:calc(20/14)}
```

## prints {"mode":"copy"}: code

```
a{line-height:calc(20/14)}
```
