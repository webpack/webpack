## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] semicolon[18,19] whitespace[19,20] at-keyword[20,27|21,27] whitespace[27,28] string[28,37|29,36] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,18] name="my-custom-rule" name[1,15] block[16,18]
    prelude: Whitespace[15,16] value=" "
```

## parses: errors

```
error[38,38]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@my-custom-rule {
}

```

## prints {"mode":"minify"}: code

```
@my-custom-rule{}
```

## prints {"mode":"copy"}: code

```
@my-custom-rule {};
@import 'foo.css';
```
