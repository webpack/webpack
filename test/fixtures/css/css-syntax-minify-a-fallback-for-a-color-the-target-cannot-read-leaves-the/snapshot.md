## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,24|18,23] number[24,27]number whitespace[27,28] number[28,31]number whitespace[31,32] number[32,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,35] name="color" name[12,17] value[18,35]
      value: Function[18,35] name="oklch" name[18,23]
        value[0]: Number[24,27] value=0.7 value[24,27]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,31] value=0.1 value[28,31]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Number[32,34] value=20 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: oklch(0.7 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:oklch(.7 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red;color:oklch(.7 .1 20)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:oklch(0.7 0.1 20)}
```
