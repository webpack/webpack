## tokenizes: tokens

```
name[0,8]="abc" name[9,16]="ab" name[17,23]="a" name[24,33]="𝐀" name[34,44]="a𝟎" end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
