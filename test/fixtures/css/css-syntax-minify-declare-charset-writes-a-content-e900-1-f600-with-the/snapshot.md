## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,23|11,22] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="content" name[2,9] value[10,23]
      value: String[10,23] value="😀" value[11,22]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "\e900\1F600";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\e900\1F600"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"\e900😀"}
```

## prints {"mode":"copy"}: code

```
a{content:"\e900\1F600"}
```
