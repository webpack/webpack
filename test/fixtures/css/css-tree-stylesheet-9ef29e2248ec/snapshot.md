## tokenizes: tokens

```
at-keyword[0,6|1,6] semicolon[6,7] at-keyword[7,13|8,13] semicolon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: AtRule[0,6] name="test0" name[1,6]
  rules[1]: AtRule[7,13] name="test1" name[8,13]
```

## prints {"mode":"beautify"}: code

```
@test0;
@test1;

```

## prints {"mode":"minify"}: code

```
@test0;@test1;
```

## prints {"mode":"copy"}: code

```
@test0;@test1;
```
