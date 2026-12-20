## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] function[21,25|21,24] ident[25,30] right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] ident[33,37] colon[37,38] whitespace[38,39] function[39,43|39,42] ident[43,48] right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,31] name="top" name[16,19] value[21,31]
      value: Function[21,31] name="var" name[21,24]
        value: Ident[25,30] value="--foo"
    declarations[2]: Declaration[33,49] name="left" name[33,37] value[39,49]
      value: Function[39,49] name="var" name[39,42]
        value: Ident[43,48] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  top: var(--foo);
  left: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;top:var(--foo);left:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; top: var(--foo); left: var(--foo); }
```
