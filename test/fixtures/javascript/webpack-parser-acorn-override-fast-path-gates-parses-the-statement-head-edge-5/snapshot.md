## tokenizes: tokens

```
break[0,5] name[6,13] ;[13,14] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,5]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic break (1:0)
```

## parses {"options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
throws: Unsyntactic break (1:0)
```
