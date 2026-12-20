## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,18|13,16|16,18]number whitespace[18,19] delim[19,20] whitespace[20,21] percentage[21,26|21,25]number right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="width" name[2,7] value[8,27]
      value: Function[8,27] name="calc" name[8,12]
        value[0]: Dimension[13,18] name="px" value=1000 name[16,18] value[13,16]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Percentage[21,26] value=0.01 value[21,25]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1e3px + 1e-2%);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1e3px + .01%)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1e3px + 1e-2%)}
```
