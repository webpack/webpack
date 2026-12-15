## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] function[17,21|17,20] ident[21,26] right-parenthesis[26,27] whitespace[27,28] delim[28,29] whitespace[29,30] number[30,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="height" name[4,10] value[12,32]
      value: Function[12,32] name="calc" name[12,16]
        value[0]: Function[17,27] name="var" name[17,20]
          value: Ident[21,26] value="--foo"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Delim[28,29] value="+"
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=2 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(var(--foo) + 2);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc(var(--foo) + 2)}
```

## prints {"mode":"copy"}: code

```
a { height: calc(var(--foo) + 2); }
```
