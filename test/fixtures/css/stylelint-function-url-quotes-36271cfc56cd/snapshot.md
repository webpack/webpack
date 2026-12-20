## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,86|21,85] right-parenthesis[86,87] semicolon[87,88] whitespace[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[2,90]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,87] name="background" name[4,14] value[16,87]
      value: Function[16,87] name="url" name[16,19]
        value: String[20,86] value="data:image/svg+xml;utf8,<svg height=\"100\" width=\"100\"></svg>" value[21,85]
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
a { background: url("data:image/svg+xml;utf8,<svg height=\"100\" width=\"100\"></svg>"); }
```
