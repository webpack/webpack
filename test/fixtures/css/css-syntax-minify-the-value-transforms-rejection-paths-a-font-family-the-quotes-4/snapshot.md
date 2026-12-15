## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] string[18,25|19,24] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font-family" name[2,13] value[14,26]
      value: Function[14,26] name="foo" name[14,17]
        value: String[18,25] value="Arial" value[19,24]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: foo("Arial");
}

```

## prints {"mode":"minify"}: code

```
a{font-family:foo("Arial")}
```

## prints {"mode":"copy"}: code

```
a{font-family:foo("Arial")}
```
