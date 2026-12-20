## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,40|16,39] ident[40,43] comma[43,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,52] ident[52,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,57] name="background" name[4,14] value[16,57]
      value: Function[16,57] name="-webkit-radial-gradient" name[16,39]
        value[0]: Ident[40,43] value="red"
        value[1]: Comma[43,44] value=","
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="green"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,52] value=" "
        value[6]: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-radial-gradient(red, green, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-radial-gradient(red,green,blue)}
```

## prints {"mode":"copy"}: code

```
a { background: -webkit-radial-gradient(red, green, blue); }
```
