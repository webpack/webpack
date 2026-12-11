## tokenizes: tokens

```
name[0,13] ;[13,14] name[14,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: Identifier[0,13] name="abcdefghijklm"
  body[1]: ExpressionStatement[14,40]
    expression: Identifier[14,40] name="abcdefghijklmnopqrstuvwxyz"
```

## prints {"mode":"beautify"}: code

```
abcdefghijklm;
abcdefghijklmnopqrstuvwxyz;
```

## prints {"mode":"minify"}: code

```
abcdefghijklm;abcdefghijklmnopqrstuvwxyz;
```

## prints {"mode":"copy"}: code

```
abcdefghijklm;abcdefghijklmnopqrstuvwxyz
```
