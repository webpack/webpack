## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] function[17,24|17,23] number[24,26]integer comma[26,27] whitespace[27,28] number[28,30]integer right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="line-height" name[4,15] value[17,31]
      value: Function[17,31] name="random" name[17,23]
        value[0]: Number[24,26] value=10 integer value[24,26]
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Number[28,30] value=50 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: random(10, 50);
}

```

## prints {"mode":"minify"}: code

```
a{line-height:random(10,50)}
```

## prints {"mode":"copy"}: code

```
a { line-height: random(10, 50); }
```
