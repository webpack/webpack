## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] function[23,27|23,26] ident[27,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,33] name="color" name[16,21] value[23,33]
      value: Function[23,33] name="var" name[23,26]
        value: Ident[27,32] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; color: var(--foo); }
```
