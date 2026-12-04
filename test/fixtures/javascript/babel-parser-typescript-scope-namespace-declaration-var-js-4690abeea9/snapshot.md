## tokenizes: tokens

```
name[0,7] class[8,13] name[14,17] {[18,19] }[20,21] name[22,29] name[30,36] string[37,42|38,41]="bar" {[43,44] export[47,53] var[54,57] name[58,61] :[61,62] name[63,66] ;[66,67] }[68,69] end=70
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
