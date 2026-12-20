## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] function[7,11|7,10] dimension[11,13|11,12|12,13]integer right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="page" name[1,5] block[15,17]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Function[7,14] name="nth" name[7,10]
      value: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :nth(2n) {
}

```

## prints {"mode":"minify"}: code

```
@page :nth(2n){}
```

## prints {"mode":"copy"}: code

```
@page :nth(2n) {}
```
