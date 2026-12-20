## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,23|18,22] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="flex-line-count" name[2,17] value[18,29]
      value: Function[18,29] name="calc" name[18,22]
        value[0]: Number[23,24] value=1 integer value[23,24]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Delim[25,26] value="+"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=1 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-line-count: calc(1 + 1);
}

```

## prints {"mode":"minify"}: code

```
a{flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
a{flex-line-count:calc(1 + 1)}
```
