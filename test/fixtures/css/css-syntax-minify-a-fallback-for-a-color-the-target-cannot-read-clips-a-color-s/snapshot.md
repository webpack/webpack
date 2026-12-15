## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,17]number whitespace[17,18] number[18,21]number whitespace[21,22] number[22,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="color" name[2,7] value[8,26]
      value: Function[8,26] name="oklch" name[8,13]
        value[0]: Number[14,17] value=0.7 value[14,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=0.4 value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,25] value=150 integer value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.7 0.4 150);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .4 150)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#00d600;color:oklch(.7 .4 150)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{color:#00d600;color:oklch(.7 .4 150)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(0.7 0.4 150)}
```
