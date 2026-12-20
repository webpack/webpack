## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] right-parenthesis[21,22] whitespace[22,23] function[23,27|23,26] ident[27,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="margin" name[4,10] value[12,33]
      value[0]: Function[12,22] name="var" name[12,15]
        value: Ident[16,21] value="--foo"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Function[23,33] name="var" name[23,26]
        value: Ident[27,32] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--foo) var(--bar);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--foo)var(--bar)}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--foo) var(--bar); }
```
