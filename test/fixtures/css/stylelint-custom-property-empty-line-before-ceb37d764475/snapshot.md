## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] whitespace[10,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[6,10] block[8,10]
      prelude[0]: Ident[6,7] value="a"
      prelude[1]: Whitespace[7,8] value=" "
    declarations: Declaration[16,26] name="--foo" name[16,21] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  a {
  }

  --foo: red;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red}
```

## prints {"mode":"copy"}: code

```
"a {\r\n a {} \r\n\r\n --foo: red;}"
```
