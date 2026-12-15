## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Function[8,23] name="calc-size" name[8,17]
        value: Ident[18,22] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(auto)}
```
