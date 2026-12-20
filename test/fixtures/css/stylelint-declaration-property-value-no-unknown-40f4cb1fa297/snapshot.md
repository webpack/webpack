## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] ident[29,32] colon[32,33] whitespace[33,34] function[34,38|34,37] ident[38,43] right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,27] name="--foo" name[16,21] value[23,27]
      value: Ident[23,27] value="blue"
    declarations[2]: Declaration[29,44] name="top" name[29,32] value[34,44]
      value: Function[34,44] name="var" name[34,37]
        value: Ident[38,43] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  --foo: blue;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:blue;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; --foo: blue; top: var(--foo); }
```
