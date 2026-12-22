## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] string[14,32|15,31] whitespace[32,33] function[33,39|33,38] number[39,41]number whitespace[41,42] number[42,44]number whitespace[44,45] number[45,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,49] name="background" name[3,13] value[14,49]
      value[0]: String[14,32] value="oklch(.7 .2 150)" value[15,31]
      value[1]: Whitespace[32,33] value=" "
      value[2]: Function[33,49] name="oklch" name[33,38]
        value[0]: Number[39,41] value=0.7 value[39,41]
        value[1]: Whitespace[41,42] value=" "
        value[2]: Number[42,44] value=0.2 value[42,44]
        value[3]: Whitespace[44,45] value=" "
        value[4]: Number[45,48] value=150 integer value[45,48]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: "oklch(.7 .2 150)" oklch(0.7 0.2 150);
}

```

## prints {"mode":"minify"}: code

```
.a{background:"oklch(.7 .2 150)"oklch(.7 .2 150)}
```

## prints {"mode":"copy"}: code

```
.a{background:"oklch(.7 .2 150)" oklch(.7 .2 150)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15.0"]}}: code

```
.a{background:"oklch(.7 .2 150)"#00bf54;background:"oklch(.7 .2 150)"color(display-p3 .317813 .736696 .379141);background:"oklch(.7 .2 150)"oklch(.7 .2 150)}
```
