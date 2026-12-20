## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,29|11,28] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="content" name[2,9] value[10,29]
      value: String[10,29] value="😀a😀 b" value[11,28]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "\1F600 a\1F600  b";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\1F600 a\1F600  b"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀a😀 b"}
```

## prints {"mode":"copy"}: code

```
a{content:"\1F600 a\1F600  b"}
```
