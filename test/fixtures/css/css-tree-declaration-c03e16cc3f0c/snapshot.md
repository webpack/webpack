## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,20] colon[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="--var" name[2,7] value[8,24]
      value: SimpleBlock[8,24] value="{"
        value[0]: Ident[9,12] value="foo"
        value[1]: Colon[12,13] value=":"
        value[2]: Ident[13,16] value="bar"
        value[3]: Semicolon[16,17] value=";"
        value[4]: Ident[17,20] value="baz"
        value[5]: Colon[20,21] value=":"
        value[6]: SimpleBlock[21,23] value="{"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: {
    foo: bar;
    baz: {};
  };
}

```

## prints {"mode":"minify"}: code

```
a{--var:{foo:bar;baz:{}}}
```

## prints {"mode":"copy"}: code

```
a{--var:{foo:bar;baz:{}}}
```
