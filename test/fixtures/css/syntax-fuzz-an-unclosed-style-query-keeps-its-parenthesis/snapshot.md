## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] left-parenthesis[17,18] right-parenthesis[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="container" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,19] name="style" name[11,16]
      value: SimpleBlock[17,19] value="("
```

## prints {"mode":"beautify"}: code

```
@container style(());

```

## prints {"mode":"copy"}: code

```
@container style(()
```

## prints {"mode":"minify"}: code

```
@container style(());
```
