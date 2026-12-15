## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] semicolon[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: AtRule[0,6] name="test" name[1,5]
    prelude: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
@test;

```

## prints {"mode":"copy"}: code

```
@test ;
```

## prints {"mode":"minify"}: code

```
@test;
```
