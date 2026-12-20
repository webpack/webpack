## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,20] whitespace[20,21] function[21,23|21,22] percentage[23,27|23,26]integer right-parenthesis[27,28] right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="color" name[11,16]
        value[0]: Ident[17,20] value="red"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Function[21,28] name="s" name[21,22]
          value: Percentage[23,27] value=-10 integer value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(red s(-10%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color(red s(-10%))}
```

## prints {"mode":"copy"}: code

```
a { color: color(red s(-10%)); }
```
