## tokenizes: tokens

```
at-keyword[0,7|1,7] left-square-bracket[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] function[16,21|16,20] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="mediaa" name[1,7]
    prelude: SimpleBlock[7,21] value="["
      value[0]: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--x"
      value[1]: Function[16,21] name="calc" name[16,20]
```

## prints {"mode":"beautify"}: code

```
@mediaa [var(--x)calc()];

```

## prints {"mode":"minify"}: code

```
@mediaa[var(--x)calc()];
```

## prints {"mode":"copy"}: code

```
@mediaa[var(--x)calc(
```
