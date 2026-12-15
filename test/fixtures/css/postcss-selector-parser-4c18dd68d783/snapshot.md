## tokenizes: tokens

```
ident[0,3] colon[3,4] function[4,8|4,7] ident[8,9] comma[9,10] whitespace[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Function[4,12] name="has" name[4,7]
      value[0]: Ident[8,9] value="a"
      value[1]: Comma[9,10] value=","
      value[2]: Whitespace[10,11] value=" "
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
div:has(a,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div:has(a,){color:red}
```

## prints {"mode":"copy"}: code

```
div:has(a, ){color:red}
```
