## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,24|18,23] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="background" name[2,12] value[13,25]
      value: Function[13,25] name="url" name[13,16]
        value: String[17,24] value="a.png" value[18,23]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("a.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a.png)}
```

## prints {"mode":"copy"}: code

```
a{background:url('a.png')}
```
