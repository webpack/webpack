## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] function[19,25|19,24] number[25,27]number whitespace[27,28] number[28,30]number whitespace[30,31] number[31,33]integer right-parenthesis[33,34] comma[34,35] ident[35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="color" name[2,7] value[8,39]
      value: Function[8,39] name="light-dark" name[8,18]
        value[0]: Function[19,34] name="oklch" name[19,24]
          value[0]: Number[25,27] value=0.7 value[25,27]
          value[1]: Whitespace[27,28] value=" "
          value[2]: Number[28,30] value=0.1 value[28,30]
          value[3]: Whitespace[30,31] value=" "
          value[4]: Number[31,33] value=20 integer value[31,33]
        value[1]: Comma[34,35] value=","
        value[2]: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(oklch(0.7 0.1 20), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(oklch(.7 .1 20),red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:light-dark(oklch(.7 .1 20),red)}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(oklch(.7 .1 20),red)}
```
