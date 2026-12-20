## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] percentage[16,19|16,18]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="width" name[4,9] value[11,24]
      value: Function[11,24] name="calc" name[11,15]
        value[0]: Percentage[16,19] value=10 integer value[16,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="-"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=5 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(10% - 5);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(10% - 5)}
```

## prints {"mode":"copy"}: code

```
a { width: calc(10% - 5); }
```
