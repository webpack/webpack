## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,10]integer whitespace[10,11] ident[11,16] delim[16,17] number[17,20]number whitespace[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" name[2,6] value[7,26]
      value[0]: Number[7,10] value=700 integer value[7,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Ident[11,16] value="LARGE"
      value[3]: Delim[16,17] value="/"
      value[4]: Number[17,20] value=1.5 value[17,20]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Ident[21,26] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 700 large/1.5 serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:700 LARGE/1.5 serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:700 LARGE/1.5 serif}
```

## prints {"mode":"copy"}: code

```
a{font:700 LARGE/1.5 serif}
```
