## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] percentage[17,19|17,18]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="height" name[4,10] value[12,24]
      value: Function[12,24] name="calc" name[12,16]
        value[0]: Percentage[17,19] value=2 integer value[17,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(2% + 2);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc(2% + 2)}
```

## prints {"mode":"copy"}: code

```
a { height: calc(2% + 2); }
```
