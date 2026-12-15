## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,6] whitespace[6,7] delim[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="b" name[2,3] value[4,8]
      value[0]: Ident[4,6] value="x1"
      value[1]: Whitespace[6,7] value=" "
      value[2]: Delim[7,8] value="%"
```

## prints {"mode":"beautify"}: code

```
a {
  b: x1 %;
}

```

## prints {"mode":"minify"}: code

```
a{b:x1%}
```

## prints {"mode":"copy"}: code

```
a{b:x1 %}
```
