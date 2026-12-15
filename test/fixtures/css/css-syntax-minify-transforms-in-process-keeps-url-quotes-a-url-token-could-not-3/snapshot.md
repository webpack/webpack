## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,27|18,26] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background" name[2,12] value[13,28]
      value: Function[13,28] name="url" name[13,16]
        value: String[17,27] value="a\\b.png" value[18,26]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("a\\b.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("a\\b.png")}
```

## prints {"mode":"copy"}: code

```
a{background:url("a\\b.png")}
```
