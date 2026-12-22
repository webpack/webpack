## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] string[14,28|15,27] whitespace[28,29] function[29,35|29,34] number[35,37]number whitespace[37,38] number[38,40]number whitespace[40,41] number[41,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,44] name="background" name[3,13] value[14,44]
      value[0]: String[14,28] value="oklch(1 0 0)" value[15,27]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Function[29,44] name="oklch" name[29,34]
        value[0]: Number[35,37] value=0.5 value[35,37]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Number[38,40] value=0.1 value[38,40]
        value[3]: Whitespace[40,41] value=" "
        value[4]: Number[41,43] value=20 integer value[41,43]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: "oklch(1 0 0)" oklch(0.5 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
.a{background:"oklch(1 0 0)"oklch(.5 .1 20)}
```

## prints {"mode":"copy"}: code

```
.a{background:"oklch(1 0 0)" oklch(.5 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:"oklch(1 0 0)" #944a4b;background:"oklch(1 0 0)" oklch(.5 .1 20)}
```
