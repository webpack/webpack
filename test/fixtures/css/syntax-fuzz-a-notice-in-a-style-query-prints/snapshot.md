## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] left-parenthesis[17,18] left-parenthesis[18,19] right-parenthesis[19,20] right-parenthesis[20,21] comment[21,26|23,24|21,23]/* right-parenthesis[26,27] left-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="container" name[1,10] block[27,28]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,27] name="style" name[11,16]
      value: SimpleBlock[17,21] value="("
        value: SimpleBlock[18,20] value="("
```

## prints {"mode":"beautify"}: code

```
@container style((())/*!*/) {
}

```

## prints {"mode":"copy"}: code

```
@container style((())/*!*/){
```

## prints {"mode":"minify"}: code

```
/*!*/
```
