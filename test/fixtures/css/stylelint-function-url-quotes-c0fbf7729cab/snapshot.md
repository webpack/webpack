## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,117|27,116] right-parenthesis[117,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] end=121
```

## parses: tree

```
Stylesheet[0,121]
  rules: QualifiedRule[0,121] block[2,121]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,118] name="background-image" name[4,20] value[22,118]
      value: Function[22,118] name="url" name[22,25]
        value: String[26,117] value="data:image/svg+xml;utf8,<svg height=\"100\" width=\"100\"><style>.cls-1{}</style></svg>" value[27,116]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(
    'data:image/svg+xml;utf8,<svg height="100" width="100">\3c style>.cls-1{}\3c /style></svg>'
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url('data:image/svg+xml;utf8,<svg height="100" width="100">\3c style>.cls-1{}\3c /style></svg>')}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('data:image/svg+xml;utf8,<svg height="100" width="100">\3c style>.cls-1{}\3c /style></svg>'); }
```
