## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] percentage[16,19|16,18]integer whitespace[19,20] delim[20,21] whitespace[21,22] function[22,30|22,29] number[30,31]integer right-parenthesis[31,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="width" name[4,9] value[11,33]
      value: Function[11,33] name="calc" name[11,15]
        value[0]: Percentage[16,19] value=10 integer value[16,18]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="*"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Function[22,32] name="unknown" name[22,29]
          value: Number[30,31] value=1 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(10% * unknown(1));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(10%*unknown(1))}
```

## prints {"mode":"copy"}: code

```
a { width: calc(10% * unknown(1)); }
```
