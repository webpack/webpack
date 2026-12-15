## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,14|4,13] ident[14,18] comma[18,19] ident[19,23] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="calc-size" name[4,13]
        value[0]: Ident[14,18] value="auto"
        value[1]: Comma[18,19] value=","
        value[2]: Ident[19,23] value="size"
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc-size(auto,size);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc-size(auto,size)}
```

## prints {"mode":"copy"}: code

```
a{x:calc-size(auto,size)}
```
