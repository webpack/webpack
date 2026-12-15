## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,8] whitespace[8,9] ident[9,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="dir" name[1,4]
      value[0]: Ident[5,8] value="foo"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,12] value="var"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
:dir(foo var) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:dir(foo var){color:red}
```

## prints {"mode":"copy"}: code

```
:dir(foo var){color:red}
```
