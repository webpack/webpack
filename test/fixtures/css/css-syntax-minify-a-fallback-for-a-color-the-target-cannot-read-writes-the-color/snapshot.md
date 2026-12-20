## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,15|12,14]integer whitespace[15,16] number[16,20]number whitespace[20,21] number[21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="color" name[2,7] value[8,24]
      value: Function[8,24] name="lab" name[8,11]
        value[0]: Percentage[12,15] value=40 integer value[12,14]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Number[16,20] value=56.6 value[16,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,23] value=39 integer value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(40% 56.6 39);
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"shortenColors":false}}: code

```
a{color:#b32323;color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#b32323;color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 110"]}}: code

```
a{color:#b32323;color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"colorFallbacks":false}}: code

```
a{color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{color:lab(40% 56.6 39)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 111"]}}: code

```
a{color:lab(40% 56.6 39)}
```

## prints {"mode":"copy"}: code

```
a{color:lab(40% 56.6 39)}
```
