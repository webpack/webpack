## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,14|11,13] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="content" name[2,9] value[10,14]
      value: String[10,14] value="😀" value[11,13]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "😀";
}

```

## prints {"mode":"minify"}: code

```
a{content:"😀"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"copy"}: code

```
a{content:"😀"}
```
