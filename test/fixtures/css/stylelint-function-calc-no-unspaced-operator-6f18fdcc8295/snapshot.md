## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,20] whitespace[20,21] function[21,23|21,22] whitespace[23,24] percentage[24,28|24,27]integer right-parenthesis[28,29] right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="color" name[11,16]
        value[0]: Ident[17,20] value="red"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Function[21,29] name="s" name[21,22]
          value[0]: Whitespace[23,24] value=" "
          value[1]: Percentage[24,28] value=-10 integer value[24,27]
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
a { color: color(red s( -10%)); }
```
