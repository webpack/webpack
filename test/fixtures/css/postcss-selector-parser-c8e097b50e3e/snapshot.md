## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] whitespace[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="has" name[2,5]
      value[0]: Delim[6,7] value=">"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,11] value="img"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a:has(> img) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:has(>img){color:red}
```

## prints {"mode":"copy"}: code

```
a:has(> img){color:red}
```
