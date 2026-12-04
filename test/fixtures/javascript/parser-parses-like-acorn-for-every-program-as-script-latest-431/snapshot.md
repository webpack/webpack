## tokenizes: tokens

```
for[0,8]="for" error[0,8]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ForStatement[0,20]
    body: BreakStatement[14,20]
```

## parses: errors

```
warning[0,8]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword for (1:0)
```
