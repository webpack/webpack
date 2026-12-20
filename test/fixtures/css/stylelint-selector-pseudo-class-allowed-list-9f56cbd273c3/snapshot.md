## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] function[7,11|7,10] number[11,12]integer right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="page" name[1,5] block[14,16]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Function[7,13] name="nth" name[7,10]
      value: Number[11,12] value=1 integer value[11,12]
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :nth(1) {
}

```

## prints {"mode":"minify"}: code

```
@page :nth(1){}
```

## prints {"mode":"copy"}: code

```
@page :nth(1) {}
```
