## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] whitespace[14,15] ident[15,16] right-curly-bracket[16,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="--foo" name[4,9] value[11,17]
      value: SimpleBlock[11,17] value="{"
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Whitespace[14,15] value=" "
        value[3]: Ident[15,16] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: {
    a: b;
  };
}

```

## prints {"mode":"minify"}: code

```
a{--foo:{a: b}}
```

## prints {"mode":"copy"}: code

```
a { --foo: {a: b}; }
```
