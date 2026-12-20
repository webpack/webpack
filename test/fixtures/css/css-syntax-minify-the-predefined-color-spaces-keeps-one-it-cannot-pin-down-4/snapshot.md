## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,20] value=1 integer value[19,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 1 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb 1 0)}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb 1 0)}
```
