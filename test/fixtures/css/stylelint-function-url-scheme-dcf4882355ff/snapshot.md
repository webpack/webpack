## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,41|21,40] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="background" name[4,14] value[16,42]
      value: Function[16,42] name="url" name[16,19]
        value: String[20,41] value="http://@{host}/path" value[21,40]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("http://@{host}/path");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://@{host}/path)}
```

## prints {"mode":"copy"}: code

```
a { background: url('http://@{host}/path'); }
```
