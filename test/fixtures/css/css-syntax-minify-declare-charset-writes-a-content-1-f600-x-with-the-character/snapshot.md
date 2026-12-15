## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,21|11,20] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="content" name[2,9] value[10,21]
      value: String[10,21] value="😀x" value[11,20]
```

## prints {"mode":"beautify"}: code

```
"a {\n  content: \"\\1F600\r\nx\";\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{content:\"\\1F600\r\nx\"}"
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀x"}
```

## prints {"mode":"copy"}: code

```
"a{content:\"\\1F600\r\nx\"}"
```
