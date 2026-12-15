## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
    declarations[1]: Declaration[14,33] name="top" name[14,17] value[19,33]
      value[0]: Function[19,29] name="var" name[19,22]
        value: Ident[23,28] value="--foo"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 0;
  top: var(--foo) red;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:0;top:var(--foo)red}
```

## prints {"mode":"copy"}: code

```
a { --foo: 0; top: var(--foo) red; }
```
