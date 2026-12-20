## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer whitespace[9,10] percentage[10,14|10,13]integer whitespace[14,15] percentage[15,18|15,17]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,24]number right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="hsl" name[4,7]
        value[0]: Number[8,9] value=0 integer value[8,9]
        value[1]: Whitespace[9,10] value=" "
        value[2]: Percentage[10,14] value=100 integer value[10,13]
        value[3]: Whitespace[14,15] value=" "
        value[4]: Percentage[15,18] value=50 integer value[15,17]
        value[5]: Whitespace[18,19] value=" "
        value[6]: Delim[19,20] value="/"
        value[7]: Whitespace[20,21] value=" "
        value[8]: Number[21,24] value=1.5 value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(0 100% 50% / 1.5);
}

```

## prints {"mode":"minify"}: code

```
a{x:hsl(0 100% 50% / 1.5)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(0 100% 50% / 1.5)}
```
