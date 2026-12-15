## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,27|11,26] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="color" name[4,9] value[11,28]
      value: Function[11,28] name="getDefaultColor" name[11,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: getdefaultcolor();
}

```

## prints {"mode":"minify"}: code

```
a{color:getdefaultcolor()}
```

## prints {"mode":"copy"}: code

```
a { color: getDefaultColor(); }
```
