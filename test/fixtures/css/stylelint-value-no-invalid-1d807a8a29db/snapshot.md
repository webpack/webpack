## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="--foo" name[4,9] value[11,24]
      value: Function[11,24] name="calc" name[11,15]
        value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: calc(1px + 2);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:calc(1px + 2)}
```

## prints {"mode":"copy"}: code

```
a { --foo: calc(1px + 2); }
```
