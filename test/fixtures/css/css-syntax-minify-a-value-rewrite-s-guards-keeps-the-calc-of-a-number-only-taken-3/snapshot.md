## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] function[22,27|22,26] number[27,28]integer whitespace[28,29] delim[29,30] whitespace[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="-webkit-perspective" name[2,21] value[22,33]
      value: Function[22,33] name="calc" name[22,26]
        value[0]: Number[27,28] value=2 integer value[27,28]
        value[1]: Whitespace[28,29] value=" "
        value[2]: Delim[29,30] value="+"
        value[3]: Whitespace[30,31] value=" "
        value[4]: Number[31,32] value=3 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-perspective: calc(2 + 3);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-perspective:calc(5)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-perspective:calc(2 + 3)}
```
