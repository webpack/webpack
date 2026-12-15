## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,20|15,19] number[20,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="flex-grow" name[4,13] value[15,26]
      value: Function[15,26] name="calc" name[15,19]
        value[0]: Number[20,21] value=2 integer value[20,21]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="-"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: calc(2 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{flex-grow:1}
```

## prints {"mode":"copy"}: code

```
a { flex-grow: calc(2 - 1); }
```
