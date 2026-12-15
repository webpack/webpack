## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[6,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,17] name="--foo" name[8,13] value[15,17]
      value: SimpleBlock[15,17] value="{"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo: {};
}

```

## prints {"mode":"minify"}: code

```
:root{--foo:{}}
```

## prints {"mode":"copy"}: code

```
:root { --foo: {}; }
```
