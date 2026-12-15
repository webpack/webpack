## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,22|12,21] ident[22,26] comma[26,27] whitespace[27,28] ident[28,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="height" name[4,10] value[12,33]
      value: Function[12,33] name="calc-size" name[12,21]
        value[0]: Ident[22,26] value="auto"
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Ident[28,32] value="size"
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc-size(auto, size);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc-size(auto,size)}
```

## prints {"mode":"copy"}: code

```
a { height: calc-size(auto, size); }
```
