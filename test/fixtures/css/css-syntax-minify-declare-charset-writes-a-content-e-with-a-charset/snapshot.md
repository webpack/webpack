## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,13|11,12] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="content" name[2,9] value[10,13]
      value: String[10,13] value="é" value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "é";
}

```

## prints {"mode":"minify"}: code

```
a{content:"é"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"é"}
```

## prints {"mode":"copy"}: code

```
a{content:"é"}
```
