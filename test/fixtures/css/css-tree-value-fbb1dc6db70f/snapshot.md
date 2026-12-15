## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] whitespace[8,10] string[10,21|11,20] whitespace[21,23] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="p" name[2,3] value[4,24]
      value: Function[4,24] name="url" name[4,7]
        value[0]: Whitespace[8,10] value="  "
        value[1]: String[10,21] value="p (1).png" value[11,20]
        value[2]: Whitespace[21,23] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: url("p (1).png");
}

```

## prints {"mode":"minify"}: code

```
a{p:url("p (1).png")}
```

## prints {"mode":"copy"}: code

```
a{p:url(  'p (1).png'  )}
```
