## tokenizes: tokens

```
at-keyword[0,6|1,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="media" name[1,6]
```

## parses {"entry":"parseAComponentValue"}: tree

```
AtKeyword[0,6] value="media" name[1,6]
```

## prints {"mode":"beautify"}: code

```
@media;

```

## prints {"mode":"copy"}: code

```
@media
```

## prints {"mode":"minify"}: code

```
@media;
```
