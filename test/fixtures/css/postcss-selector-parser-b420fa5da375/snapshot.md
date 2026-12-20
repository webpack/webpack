## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,13] right-parenthesis[13,14] colon[14,15] ident[15,20] whitespace[20,21] delim[21,22] ident[22,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="merge" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,13] value="group"
    prelude[2]: Colon[14,15] value=":"
    prelude[3]: Ident[15,20] value="hover"
    prelude[4]: Whitespace[20,21] value=" "
    prelude[5]: Delim[21,22] value="."
    prelude[6]: Ident[22,25] value="foo"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
:merge(.group):hover .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:merge(.group):hover .foo{color:red}
```

## prints {"mode":"copy"}: code

```
:merge(.group):hover .foo{color:red}
```
