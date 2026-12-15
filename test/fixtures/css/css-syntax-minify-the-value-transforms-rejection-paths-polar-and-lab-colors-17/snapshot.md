## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer whitespace[9,10] percentage[10,14|10,13]integer whitespace[14,15] percentage[15,18|15,17]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,23]number right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="hsl" name[4,7]
        value[0]: Number[8,9] value=0 integer value[8,9]
        value[1]: Whitespace[9,10] value=" "
        value[2]: Percentage[10,14] value=100 integer value[10,13]
        value[3]: Whitespace[14,15] value=" "
        value[4]: Percentage[15,18] value=50 integer value[15,17]
        value[5]: Whitespace[18,19] value=" "
        value[6]: Delim[19,20] value="/"
        value[7]: Whitespace[20,21] value=" "
        value[8]: Number[21,23] value=0.8 value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(0 100% 50% / 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{x:#f00c}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{x:hsl(0 100% 50% / .8)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(0 100% 50% / .8)}
```
