## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,19]number whitespace[19,20] number[20,25]number whitespace[25,26] number[26,31]number right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="oklch" name[8,13]
        value[0]: Number[14,19] value=0.6322 value[14,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Number[20,25] value=0.2577 value[20,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,31] value=29.23 value[26,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.6322 0.2577 29.23);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.6322 .2577 29.23)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 110"]}}: code

```
a{color:#ff0704;color:oklch(.6322 .2577 29.23)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 111"]}}: code

```
a{color:oklch(.6322 .2577 29.23)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(.6322 .2577 29.23)}
```
