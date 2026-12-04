## tokenizes: tokens

```
name[0,3] name[4,8] name[9,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[4,8]:unexpected-reserved-word warning[4,8]:strict-eval-arguments-binding error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (2:0)
```
