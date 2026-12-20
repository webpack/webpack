## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,42|18,41] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="background" name[2,12] value[13,43]
      value: Function[13,43] name="url" name[13,16]
        value: String[17,42] value="data:text/plain,%7F%20a" value[18,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:text/plain,%7F%20a");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:text/plain,%7F\ a)}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:text/plain,%7F%20a")}
```
