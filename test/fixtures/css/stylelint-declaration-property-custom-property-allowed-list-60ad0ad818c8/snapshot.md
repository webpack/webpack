## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,25] right-parenthesis[25,26] whitespace[26,27] ident[27,32] whitespace[32,33] function[33,37|33,36] ident[37,42] right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="border" name[4,10] value[12,43]
      value[0]: Function[12,26] name="var" name[12,15]
        value: Ident[16,25] value="--foo-baz"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,32] value="solid"
      value[3]: Whitespace[32,33] value=" "
      value[4]: Function[33,43] name="var" name[33,36]
        value: Ident[37,42] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  border: var(--foo-baz) solid var(--bar);
}

```

## prints {"mode":"minify"}: code

```
a{border:var(--foo-baz)solid var(--bar)}
```

## prints {"mode":"copy"}: code

```
a { border: var(--foo-baz) solid var(--bar); }
```
