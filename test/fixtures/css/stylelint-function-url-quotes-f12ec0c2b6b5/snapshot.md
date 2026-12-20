## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,130|27,129] right-parenthesis[130,131] semicolon[131,132] whitespace[132,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[2,134]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,131] name="background-image" name[4,20] value[22,131]
      value: Function[22,131] name="url" name[22,25]
        value: String[26,130] value="data:image/svg+xml,<svg height=\"100\" width=\"100\"><style>.cls-1{fill-rule:evenodd;}</style></svg>" value[27,129]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(
    'data:image/svg+xml,<svg height="100" width="100">\3c style>.cls-1{fill-rule:evenodd;}\3c /style></svg>'
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url('data:image/svg+xml,<svg height="100" width="100">\3c style>.cls-1{fill-rule:evenodd;}\3c /style></svg>')}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('data:image/svg+xml,<svg height="100" width="100">\3c style>.cls-1{fill-rule:evenodd;}\3c /style></svg>'); }
```
