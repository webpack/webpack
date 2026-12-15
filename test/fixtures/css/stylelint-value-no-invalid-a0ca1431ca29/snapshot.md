## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,18|14,17] ident[18,23] right-parenthesis[23,24] whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="top" name[4,7] value[9,29]
      value: Function[9,29] name="calc" name[9,13]
        value[0]: Function[14,24] name="var" name[14,17]
          value: Ident[18,23] value="--foo"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Delim[25,26] value="+"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=2 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(var(--foo) + 2);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(var(--foo) + 2)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(var(--foo) + 2); }
```
