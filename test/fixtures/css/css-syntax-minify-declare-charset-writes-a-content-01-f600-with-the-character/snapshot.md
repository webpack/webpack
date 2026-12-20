## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,19|11,18] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="content" name[2,9] value[10,19]
      value: String[10,19] value="😀" value[11,18]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "\01F600";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\01F600"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"copy"}: code

```
a{content:"\01F600"}
```
