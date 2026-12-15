## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,28|18,27] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="background" name[2,12] value[13,29]
      value: Function[13,29] name="url" name[13,16]
        value: String[17,28] value="a b c.png" value[18,27]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("a b c.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("a b c.png")}
```

## prints {"mode":"copy"}: code

```
a{background:url("a b c.png")}
```
