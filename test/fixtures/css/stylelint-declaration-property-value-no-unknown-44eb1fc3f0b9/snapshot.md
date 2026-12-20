## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] ident[26,29] colon[29,30] whitespace[30,31] function[31,35|31,34] ident[35,40] right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
    declarations[1]: Declaration[14,24] name="--foo" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
    declarations[2]: Declaration[26,41] name="top" name[26,29] value[31,41]
      value: Function[31,41] name="var" name[31,34]
        value: Ident[35,40] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 0;
  --foo: red;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 0; --foo: red; top: var(--foo); }
```
