## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] function[19,24|19,23] function[24,28|24,27] ident[28,33] right-parenthesis[33,34] whitespace[34,35] delim[35,36] whitespace[36,37] number[37,38]integer right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=2 integer value[11,12]
    declarations[1]: Declaration[14,39] name="top" name[14,17] value[19,39]
      value: Function[19,39] name="calc" name[19,23]
        value[0]: Function[24,34] name="var" name[24,27]
          value: Ident[28,33] value="--foo"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Delim[35,36] value="*"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 2;
  top: calc(var(--foo) * 2);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:2;top:calc(var(--foo)*2)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 2; top: calc(var(--foo) * 2); }
```
