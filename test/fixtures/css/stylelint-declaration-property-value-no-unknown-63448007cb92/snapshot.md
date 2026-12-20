## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] ident[35,38] colon[38,39] whitespace[39,40] function[40,44|40,43] ident[44,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="--foo" name[4,9] value[11,21]
      value: Function[11,21] name="var" name[11,14]
        value: Ident[15,20] value="--bar"
    declarations[1]: Declaration[23,33] name="--bar" name[23,28] value[30,33]
      value: Ident[30,33] value="red"
    declarations[2]: Declaration[35,50] name="top" name[35,38] value[40,50]
      value: Function[40,50] name="var" name[40,43]
        value: Ident[44,49] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: var(--bar);
  --bar: red;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:var(--bar);--bar:red;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: var(--bar); --bar: red; top: var(--foo); }
```
