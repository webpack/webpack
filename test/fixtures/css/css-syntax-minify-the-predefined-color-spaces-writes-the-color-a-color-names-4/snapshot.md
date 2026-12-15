## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] ident[19,23] whitespace[23,24] ident[24,28] whitespace[28,29] ident[29,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Ident[19,23] value="none"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Ident[24,28] value="none"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Ident[29,33] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb none none none);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb none none none)}
```
