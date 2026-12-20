## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,16]number whitespace[16,17] number[17,19]number whitespace[19,20] number[20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="oklch" name[8,13]
        value[0]: Number[14,16] value=0.7 value[14,16]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Number[17,19] value=0.1 value[17,19]
        value[3]: Whitespace[19,20] value=" "
        value[4]: Number[20,22] value=20 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.7 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#d68585;color:oklch(.7 .1 20)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(.7 .1 20)}
```
