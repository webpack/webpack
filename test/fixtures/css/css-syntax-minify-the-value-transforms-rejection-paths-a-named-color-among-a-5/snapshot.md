## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,37|13,36] ident[37,40] comma[40,41] ident[41,46] comma[46,47] ident[47,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="background" name[2,12] value[13,53]
      value: Function[13,53] name="-webkit-linear-gradient" name[13,36]
        value[0]: Ident[37,40] value="top"
        value[1]: Comma[40,41] value=","
        value[2]: Ident[41,46] value="black"
        value[3]: Comma[46,47] value=","
        value[4]: Ident[47,52] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-linear-gradient(top, black, white);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-linear-gradient(top,black,white)}
```

## prints {"mode":"copy"}: code

```
a{background:-webkit-linear-gradient(top,black,white)}
```
