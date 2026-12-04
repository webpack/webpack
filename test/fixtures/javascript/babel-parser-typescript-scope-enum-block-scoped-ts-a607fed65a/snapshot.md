## tokenizes: tokens

```
{[0,1] name[2,6] name[7,10] {[11,12] }[12,13] }[14,15] name[16,19] name[20,23] ;[23,24] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[2,6]:unexpected-reserved-word error[7,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:2)
```
