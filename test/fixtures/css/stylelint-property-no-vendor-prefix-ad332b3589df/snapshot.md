## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="-WEBKIT-TOUCH-CALLOUT" name[4,25] value[27,31]
      value: Ident[27,31] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-touch-callout: none;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-touch-callout:none}
```

## prints {"mode":"copy"}: code

```
a { -WEBKIT-TOUCH-CALLOUT: none; }
```
