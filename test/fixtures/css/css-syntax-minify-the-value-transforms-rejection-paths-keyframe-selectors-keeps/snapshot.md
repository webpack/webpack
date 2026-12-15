## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] function[19,24|19,23] function[24,28|24,27] ident[28,31] right-parenthesis[31,32] delim[32,33] number[33,34]integer right-parenthesis[34,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="width" name[2,7] value[8,36]
      value: Function[8,36] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="em" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Function[19,35] name="calc" name[19,23]
          value[0]: Function[24,32] name="var" name[24,27]
            value: Ident[28,31] value="--w"
          value[1]: Delim[32,33] value="*"
          value[2]: Number[33,34] value=2 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1em + calc(var(--w) * 2));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1em + (var(--w)*2))}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1em + calc(var(--w)*2))}
```
