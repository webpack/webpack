## tokenizes: tokens

```
name[0,14]="interface" name[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,14]:unexpected-reserved-word error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
