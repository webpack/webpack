## tokenizes: tokens

```
at-keyword[0,9|1,9] left-parenthesis[9,10] ident[10,12] colon[12,13] ident[13,14] error[16,16]:eof-in-comment comment[14,16|16,16|14,16]/* end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="supports" name[1,9]
    prelude: SimpleBlock[9,16] value="("
      value[0]: Ident[10,12] value="--"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="a"
```

## parses: errors

```
error[16,16]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@supports (--: a /**/);

```

## prints {"mode":"minify"}: code

```
@supports(--:a);
```

## prints {"mode":"copy"}: code

```
@supports(--:a/*
```
