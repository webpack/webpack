## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,46|21,45] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="background" name[4,14] value[16,47]
      value: Function[16,47] name="url" name[16,19]
        value: String[20,46] value="https://example.com:3000" value[21,45]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("https://example.com:3000");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(https://example.com:3000)}
```

## prints {"mode":"copy"}: code

```
a { background: url('https://example.com:3000'); }
```
