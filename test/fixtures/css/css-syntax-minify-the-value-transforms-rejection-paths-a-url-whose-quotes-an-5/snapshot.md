## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,31|18,30] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="background" name[2,12] value[13,32]
      value: Function[13,32] name="url" name[13,16]
        value: String[17,31] value="http://x/y z" value[18,30]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("http://x/y z");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://x/y\ z)}
```

## prints {"mode":"copy"}: code

```
a{background:url("http://x/y z")}
```
