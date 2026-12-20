## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] function[19,25|19,24] number[25,28]number whitespace[28,29] number[29,32]number whitespace[32,33] number[33,35]integer right-parenthesis[35,36] comma[36,37] ident[37,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="color" name[2,7] value[8,41]
      value: Function[8,41] name="light-dark" name[8,18]
        value[0]: Function[19,36] name="oklch" name[19,24]
          value[0]: Number[25,28] value=0.7 value[25,28]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Number[29,32] value=0.1 value[29,32]
          value[3]: Whitespace[32,33] value=" "
          value[4]: Number[33,35] value=20 integer value[33,35]
        value[1]: Comma[36,37] value=","
        value[2]: Ident[37,40] value="red"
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
a{color:light-dark(oklch(0.7 0.1 20),red)}
```
