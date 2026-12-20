## tokenizes: tokens

```
at-keyword[0,6|1,6] semicolon[6,7] whitespace[7,8] at-keyword[8,14|9,14] semicolon[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: AtRule[0,6] name="test0" name[1,6]
  rules[1]: AtRule[8,14] name="test1" name[9,14]
```

## prints {"mode":"beautify"}: code

```
@test0;
@test1;

```

## prints {"mode":"copy"}: code

```
@test0;
@test1;
```

## prints {"mode":"minify"}: code

```
@test0;@test1;
```
