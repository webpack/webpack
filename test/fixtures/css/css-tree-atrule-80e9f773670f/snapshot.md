## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,15] colon[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="supports" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,19] value="("
      value[0]: Ident[11,15] value="flex"
      value[1]: Colon[15,16] value=":"
      value[2]: Whitespace[16,17] value=" "
      value[3]: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
@supports (flex: 1);

```

## prints {"mode":"minify"}: code

```
@supports(flex:1);
```

## prints {"mode":"copy"}: code

```
@supports (flex: 1)
```
