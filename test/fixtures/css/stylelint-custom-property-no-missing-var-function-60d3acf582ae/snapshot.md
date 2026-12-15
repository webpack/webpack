## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,28] name="color" name[16,21] value[23,28]
      value: Ident[23,28] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  color: --foo;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;color:--foo}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; color: --foo; }
```
