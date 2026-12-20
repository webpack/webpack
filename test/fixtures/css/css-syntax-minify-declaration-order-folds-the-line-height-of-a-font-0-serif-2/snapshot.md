## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer delim[8,9] number[9,10]integer whitespace[10,11] ident[11,16] delim[16,17] ident[17,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" important name[2,6] value[7,16]
      value[0]: Number[7,8] value=0 integer value[7,8]
      value[1]: Delim[8,9] value="/"
      value[2]: Number[9,10] value=2 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,16] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 0/2 serif !important;
}

```

## prints {"mode":"minify"}: code

```
a{font:0/2 serif!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:0/2 serif!important}
```

## prints {"mode":"copy"}: code

```
a{font:0/2 serif!important}
```
