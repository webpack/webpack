## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] number[15,16]integer semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] function[31,37|31,36] ident[37,42] right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,19] block[6,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,16] name="--bar" name[8,13] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
  rules[1]: QualifiedRule[20,46] block[22,46]
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Whitespace[21,22] value=" "
    declarations: Declaration[24,43] name="color" name[24,29] value[31,43]
      value: Function[31,43] name="--foo" name[31,36]
        value: Ident[37,42] value="--bar"
```

## prints {"mode":"beautify"}: code

```
:root {
  --bar: 0;
}
a {
  color: --foo(--bar);
}

```

## prints {"mode":"minify"}: code

```
:root{--bar:0}a{color:--foo(--bar)}
```

## prints {"mode":"copy"}: code

```
:root { --bar: 0; } a { color: --foo(--bar); }
```
