## tokenizes: tokens

```
error[10,11]:eof-in-escape at-keyword[0,11|1,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,11] name="0media�" name[1,11]
```

## parses: errors

```
error[10,11]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
@\30 media�;

```

## prints {"mode":"minify"}: code

```
@\30media�;
```

## prints {"mode":"copy"}: code

```
@\30 media\
```
