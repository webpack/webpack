## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,35] comma[35,36] ident[36,41] comma[41,42] ident[42,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="mask-image" name[2,12] value[13,54]
      value: Function[13,54] name="radial-gradient" name[13,28]
        value[0]: Ident[29,35] value="circle"
        value[1]: Comma[35,36] value=","
        value[2]: Ident[36,41] value="black"
        value[3]: Comma[41,42] value=","
        value[4]: Ident[42,53] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  mask-image: radial-gradient(circle, black, transparent);
}

```

## prints {"mode":"minify"}: code

```
a{mask-image:radial-gradient(circle,#000,#0000)}
```

## prints {"mode":"copy"}: code

```
a{mask-image:radial-gradient(circle,black,transparent)}
```
