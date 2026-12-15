## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] ident[20,23] semicolon[23,24] ident[24,27] colon[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="p" name[2,3] value[4,32]
      value: Function[4,32] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: SimpleBlock[15,31] value="{"
          value[0]: Ident[16,19] value="foo"
          value[1]: Colon[19,20] value=":"
          value[2]: Ident[20,23] value="bar"
          value[3]: Semicolon[23,24] value=";"
          value[4]: Ident[24,27] value="baz"
          value[5]: Colon[27,28] value=":"
          value[6]: SimpleBlock[28,30] value="{"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(
    --name,
    {
      foo: bar;
      baz: {};
    }
  );
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,{foo:bar;baz:{}})}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,{foo:bar;baz:{}})}
```
