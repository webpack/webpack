## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] percentage[14,17|14,16]integer whitespace[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Function[8,22] name="oklch" name[8,13]
        value[0]: Percentage[14,17] value=50 integer value[14,16]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,19] value=0 integer value[18,19]
        value[3]: Whitespace[19,20] value=" "
        value[4]: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(50% 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#636363}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{color:#636363}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(50% 0 0)}
```
