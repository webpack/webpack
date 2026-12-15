## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,27] semicolon[27,28] ident[28,31] colon[31,32] url[32,46|36,45] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="font-face" name[1,10] block[10,47]
    declarations[0]: Declaration[11,27] name="font-family" name[11,22] value[23,27]
      value: Ident[23,27] value="name"
    declarations[1]: Declaration[28,46] name="src" name[28,31] value[32,46]
      value: Url[32,46] value="test.woff" value[36,45]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: name;
  src: url(test.woff);
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:name;src:url(test.woff)}
```

## prints {"mode":"copy"}: code

```
@font-face{font-family:name;src:url(test.woff)}
```
