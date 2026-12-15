## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,27] semicolon[27,28] ident[28,33] colon[33,34] ident[34,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="width" name[2,7] value[8,27]
      value: Ident[8,27] value="-webkit-max-content"
    declarations[1]: Declaration[28,45] name="width" name[28,33] value[34,45]
      value: Ident[34,45] value="max-content"
```

## prints {"mode":"beautify"}: code

```
a {
  width: -webkit-max-content;
  width: max-content;
}

```

## prints {"mode":"minify"}: code

```
a{width:-webkit-max-content;width:max-content}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{width:-webkit-max-content;width:max-content}
```

## prints {"mode":"copy"}: code

```
a{width:-webkit-max-content;width:max-content}
```
