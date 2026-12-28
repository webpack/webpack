## tokenizes: tokens

```
ident[0,2] colon[2,3] comment[3,7|5,5|3,5]/* left-curly-bracket[7,8] right-curly-bracket[8,9] at-keyword[9,11|10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[9,11] name="a" name[10,11]
```

## prints {"mode":"beautify"}: code

```
/**/
@a;

```

## prints {"mode":"minify"}: code

```
@a;
```

## prints {"mode":"copy"}: code

```
--:/**/{}@a
```
