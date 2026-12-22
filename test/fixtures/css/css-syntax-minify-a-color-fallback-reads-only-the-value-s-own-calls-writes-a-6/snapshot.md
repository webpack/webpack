## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,32|19,31] right-parenthesis[32,33] whitespace[33,34] function[34,40|34,39] number[40,42]number whitespace[42,43] number[43,45]number whitespace[45,46] number[46,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,49] name="background" name[3,13] value[14,49]
      value[0]: Function[14,33] name="url" name[14,17]
        value: String[18,32] value="oklch(1 0 0)" value[19,31]
      value[1]: Whitespace[33,34] value=" "
      value[2]: Function[34,49] name="oklch" name[34,39]
        value[0]: Number[40,42] value=0.5 value[40,42]
        value[1]: Whitespace[42,43] value=" "
        value[2]: Number[43,45] value=0.1 value[43,45]
        value[3]: Whitespace[45,46] value=" "
        value[4]: Number[46,48] value=20 integer value[46,48]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("oklch(1 0 0)") oklch(0.5 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url("oklch(1 0 0)")oklch(.5 .1 20)}
```

## prints {"mode":"copy"}: code

```
.a{background:url("oklch(1 0 0)") oklch(.5 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url("oklch(1 0 0)") #944a4b;background:url("oklch(1 0 0)") oklch(.5 .1 20)}
```
