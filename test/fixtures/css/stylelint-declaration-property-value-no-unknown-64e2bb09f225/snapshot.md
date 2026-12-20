## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] function[21,25|21,24] ident[25,30] right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,31] name="top" name[16,19] value[21,31]
      value: Function[21,31] name="VAR" name[21,24]
        value: Ident[25,30] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  top: VAR(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;top:VAR(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; top: VAR(--foo); }
```
