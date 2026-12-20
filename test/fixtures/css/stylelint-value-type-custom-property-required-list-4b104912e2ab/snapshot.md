## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] ident[32,35] comma[35,36] whitespace[36,37] ident[37,41] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="background" name[4,14] value[16,42]
      value: Function[16,42] name="linear-gradient" name[16,31]
        value[0]: Ident[32,35] value="red"
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Ident[37,41] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(red, blue); }
```
