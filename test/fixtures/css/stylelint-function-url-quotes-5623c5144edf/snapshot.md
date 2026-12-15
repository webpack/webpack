## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,82|21,81] right-parenthesis[82,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[2,86]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,83] name="background" name[4,14] value[16,83]
      value: Function[16,83] name="url" name[16,19]
        value: String[20,82] value="data:image/svg+xml;utf8,<svg height=\"100\" width=\"100\"></svg>" value[21,81]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(
    'data:image/svg+xml;utf8,<svg height="100" width="100"></svg>'
  );
}

```

## prints {"mode":"minify"}: code

```
a{background:url('data:image/svg+xml;utf8,<svg height="100" width="100"></svg>')}
```

## prints {"mode":"copy"}: code

```
a { background: url('data:image/svg+xml;utf8,<svg height="100" width="100"></svg>'); }
```
