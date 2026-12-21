## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,21|14,20] ident[21,22] whitespace[22,23] string[23,38|24,37] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,39] name="background" name[3,13] value[14,39]
      value: Function[14,39] name="x)url" name[14,20]
        value[0]: Ident[21,22] value="y"
        value[1]: Whitespace[22,23] value=" "
        value[2]: String[23,38] value=".x{color:red}" value[24,37]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: x\)url(y ".x{color:red}");
}

```

## prints {"mode":"minify"}: code

```
.a{background:x\)url(y ".x{color:red}")}
```

## prints {"mode":"copy"}: code

```
.a{background:x\)url(y ".x{color:red}")}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:x\)url(y ".x{color:red}")}
```
