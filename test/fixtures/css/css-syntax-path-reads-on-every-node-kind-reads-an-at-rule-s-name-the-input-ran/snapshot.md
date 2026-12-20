## tokenizes: tokens

```
error[4,5]:eof-in-escape at-keyword[0,5|1,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: AtRule[0,5] name="foo�" name[1,5]
```

## parses: errors

```
error[4,5]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
@foo�;

```

## prints {"visit":true}: visits

```
AtRule(foo�)[0,5] /AtRule
```

## parses {"entry":"parseARule"}: tree

```
AtRule[0,5] name="foo�" name[1,5]
```

## prints {"mode":"copy"}: code

```
@foo\
```

## prints {"mode":"minify"}: code

```
@foo�;
```
