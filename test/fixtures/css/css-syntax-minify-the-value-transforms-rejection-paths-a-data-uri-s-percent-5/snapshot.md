## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,40|18,39] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="background" name[2,12] value[13,41]
      value: Function[13,41] name="url" name[13,16]
        value: String[17,40] value="data:text/plain,a%2Cb" value[18,39]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:text/plain,a%2Cb");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:text/plain,a,b)}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:text/plain,a%2Cb")}
```
