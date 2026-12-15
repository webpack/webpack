## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,29|11,28] right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="get_default_color" name[11,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: get_default_color();
}

```

## prints {"mode":"minify"}: code

```
a{color:get_default_color()}
```

## prints {"mode":"copy"}: code

```
a { color: get_default_color(); }
```
