## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,18|11,17] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="content" name[2,9] value[10,18]
      value: String[10,18] value="😀" value[11,17]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "\1F600";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\1F600"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"minify","declareCharset":true,"source":"a.css","content":"a{content:\"\\1F600\"}"}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"minify","declareCharset":false}: code

```
a{content:"\1F600"}
```

## prints {"mode":"minify","declareCharset":true,"transforms":{"rewriteEscapes":false}}: code

```
a{content:"\1F600"}
```

## prints {"mode":"copy"}: code

```
a{content:"\1F600"}
```

## prints {"mode":"minify","declareCharset":true,"map":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"minify","declareCharset":true,"map":true}: map

```
1:0 @charset "UTF-8"; <- nothing
1:17 a{content:"😀"} <- 1:0
```
