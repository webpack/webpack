## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] function[28,32|28,31] ident[32,37] right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="--foo" name[4,9] value[11,21]
      value: Function[11,21] name="var" name[11,14]
        value: Ident[15,20] value="--foo"
    declarations[1]: Declaration[23,38] name="top" name[23,26] value[28,38]
      value: Function[28,38] name="var" name[28,31]
        value: Ident[32,37] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: var(--foo);
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:var(--foo);top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: var(--foo); top: var(--foo); }
```
