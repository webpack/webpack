## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] number[18,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="z-index" name[4,11] value[13,24]
      value: Function[13,24] name="calc" name[13,17]
        value[0]: Number[18,19] value=2 integer value[18,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: calc(2 + 2);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:4}
```

## prints {"mode":"copy"}: code

```
a { z-index: calc(2 + 2); }
```
