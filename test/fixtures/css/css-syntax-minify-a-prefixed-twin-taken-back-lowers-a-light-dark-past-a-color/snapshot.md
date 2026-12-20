## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] function[19,25|19,24] ident[25,35] whitespace[35,36] number[36,37]integer whitespace[37,38] number[38,39]integer whitespace[39,40] number[40,41]integer right-parenthesis[41,42] comma[42,43] ident[43,47] right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="color" name[2,7] value[8,48]
      value: Function[8,48] name="light-dark" name[8,18]
        value[0]: Function[19,42] name="color" name[19,24]
          value[0]: Ident[25,35] value="display-p3"
          value[1]: Whitespace[35,36] value=" "
          value[2]: Number[36,37] value=1 integer value[36,37]
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,39] value=0 integer value[38,39]
          value[5]: Whitespace[39,40] value=" "
          value[6]: Number[40,41] value=0 integer value[40,41]
        value[1]: Comma[42,43] value=","
        value[2]: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(color(display-p3 1 0 0), blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(color(display-p3 1 0 0),blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{color:var(--webpack-light,color(display-p3 1 0 0))var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(color(display-p3 1 0 0),blue)}
```
