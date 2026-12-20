## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,39|13,38] ident[39,41] whitespace[41,42] ident[42,48] comma[48,49] ident[49,52] comma[52,53] ident[53,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="background" name[2,12] value[13,58]
      value: Function[13,58] name="repeating-linear-gradient" name[13,38]
        value[0]: Ident[39,41] value="to"
        value[1]: Whitespace[41,42] value=" "
        value[2]: Ident[42,48] value="bottom"
        value[3]: Comma[48,49] value=","
        value[4]: Ident[49,52] value="red"
        value[5]: Comma[52,53] value=","
        value[6]: Ident[53,57] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: repeating-linear-gradient(to bottom, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:repeating-linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:repeating-linear-gradient(to bottom,red,blue)}
```
