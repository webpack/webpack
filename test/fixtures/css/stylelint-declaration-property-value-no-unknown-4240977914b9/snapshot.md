## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] function[21,25|21,24] ident[25,30] comma[30,31] whitespace[31,32] number[32,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,34] name="top" name[16,19] value[21,34]
      value: Function[21,34] name="var" name[21,24]
        value[0]: Ident[25,30] value="--foo"
        value[1]: Comma[30,31] value=","
        value[2]: Whitespace[31,32] value=" "
        value[3]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  top: var(--foo, 0);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;top:var(--foo,0)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; top: var(--foo, 0); }
```
