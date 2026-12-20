## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] string[8,25|9,24] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="p" name[2,3] value[4,26]
      value: Function[4,26] name="url" name[4,7]
        value: String[8,25] value="http://test.com" value[9,24]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url("http://test.com");
}

```

## prints {"mode":"minify"}: code

```
a{p:url(http://test.com)}
```

## prints {"mode":"copy"}: code

```
a{p:url("http://test.com")}
```
