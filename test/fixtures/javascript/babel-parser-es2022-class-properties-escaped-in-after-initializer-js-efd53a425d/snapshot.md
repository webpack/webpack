## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] num[16,17] in[20,27]="in" error[20,27]:invalid-escaped-reserved-word end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[20,27]:invalid-escaped-reserved-word error[16,17]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword in (3:2)
```
