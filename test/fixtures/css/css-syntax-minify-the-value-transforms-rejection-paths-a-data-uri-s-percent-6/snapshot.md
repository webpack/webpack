## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,46|17,45] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="background" name[2,12] value[13,46]
      value: Url[13,46] value="data:image/png;base64,AAA%3D" value[17,45]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(data:image/png;base64,AAA%3D);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/png;base64,AAA=)}
```

## prints {"mode":"copy"}: code

```
a{background:url(data:image/png;base64,AAA%3D)}
```
