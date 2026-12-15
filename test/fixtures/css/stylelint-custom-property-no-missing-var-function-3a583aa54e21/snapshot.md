## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] function[33,37|33,36] ident[37,42] right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,21] block[6,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,18] name="--foo" name[8,13] value[15,18]
      value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[22,46] block[24,46]
    prelude[0]: Ident[22,23] value="a"
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[26,43] name="color" name[26,31] value[33,43]
      value: Function[33,43] name="var" name[33,36]
        value: Ident[37,42] value="--foo"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo: red;
}
a {
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
:root{--foo:red}a{color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
:root { --foo: red; } a { color: var(--foo); }
```
