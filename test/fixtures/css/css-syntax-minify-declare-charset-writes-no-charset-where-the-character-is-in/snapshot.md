## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,17|11,16] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="content" name[2,9] value[10,17]
      value: String[10,17] value="" value[11,16]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "\e900";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\e900"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
a{content:"\e900"}
```

## prints {"mode":"copy"}: code

```
a{content:"\e900"}
```
