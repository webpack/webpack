## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] semicolon[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,7] name="test" name[1,5]
    prelude: Whitespace[5,7] value="  "
```

## prints {"mode":"beautify"}: code

```
@test;

```

## prints {"mode":"copy"}: code

```
@test  ;
```

## prints {"mode":"minify"}: code

```
@test;
```
