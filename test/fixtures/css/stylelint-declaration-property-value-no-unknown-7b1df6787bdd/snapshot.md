## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] semicolon[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] function[18,22|18,21] ident[22,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,11] name="--foo" name[4,9]
    declarations[1]: Declaration[13,28] name="top" name[13,16] value[18,28]
      value: Function[18,28] name="var" name[18,21]
        value: Ident[22,27] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: ;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: ; top: var(--foo); }
```
