## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] export[16,22] {[23,24] name[25,26] }[27,28] name[29,33] string[34,39|35,38]="foo" ;[39,40] export[43,49] *[50,51] name[52,54] name[55,57] name[58,62] string[63,68|64,67]="foo" ;[68,69] }[70,71] end=72
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
