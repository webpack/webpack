## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,16|11,15] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="content" name[2,9] value[10,16]
      value: String[10,16] value="it's" value[11,15]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "it's";
}

```

## prints {"mode":"minify"}: code

```
a{content:"it's"}
```

## prints {"mode":"copy"}: code

```
a{content:"it's"}
```
