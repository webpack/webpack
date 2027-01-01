## tokenizes: tokens

```
at-keyword[0,7|1,7] left-square-bracket[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] delim[16,17] at-keyword[17,23|18,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="mediaa" name[1,7]
    prelude: SimpleBlock[7,23] value="["
      value[0]: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--x"
      value[1]: Delim[16,17] value="-"
      value[2]: AtKeyword[17,23] value="media" name[18,23]
```

## prints {"mode":"beautify"}: code

```
@mediaa [var(--x)-@media];

```

## prints {"mode":"minify"}: code

```
@mediaa[var(--x)-@media];
```

## prints {"mode":"copy"}: code

```
@mediaa[var(--x)-@media
```
