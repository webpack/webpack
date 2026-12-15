## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,9] semicolon[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,9] name="import" name[1,7]
    prelude: Whitespace[7,9] value="  "
```

## prints {"mode":"beautify"}: code

```
@import;

```

## prints {"mode":"copy"}: code

```
@import  ;
```

## prints {"mode":"minify"}: code

```
@import;
```
