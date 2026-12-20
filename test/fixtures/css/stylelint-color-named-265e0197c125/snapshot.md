## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,22|16,21] ident[22,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="background" name[4,14] value[16,28]
      value: Function[16,28] name="color" name[16,21]
        value: Ident[22,27] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  background: color(green);
}

```

## prints {"mode":"minify"}: code

```
a{background:color(green)}
```

## prints {"mode":"copy"}: code

```
a { background: color(green); }
```
