## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] semicolon[13,14] whitespace[14,15] at-keyword[15,32|16,32] left-parenthesis[32,33] right-parenthesis[33,34] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,13] name="keyframes" name[1,10] block[11,13]
    prelude: Whitespace[10,11] value=" "
```

## parses: errors

```
error[35,35]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@keyframes {
}

```

## prints {"mode":"minify"}: code

```
@keyframes{}
```

## prints {"mode":"copy"}: code

```
@keyframes {}; @an-element-mixin();
```
