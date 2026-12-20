## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] ident[29,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,31] name="top" name[14,17] value[19,31]
      value[0]: Function[19,29] name="var" name[19,22]
        value: Ident[23,28] value="--foo"
      value[1]: Ident[29,31] value="px"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  top: var(--foo)px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;top:var(--foo)px}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; top: var(--foo)px; }
```
