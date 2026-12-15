## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] whitespace[10,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[6,10] block[8,10]
      prelude[0]: Ident[6,7] value="a"
      prelude[1]: Whitespace[7,8] value=" "
    declarations: Declaration[14,24] name="--foo" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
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
"a {\r\n a {} \r\n --foo: red;}"
```
