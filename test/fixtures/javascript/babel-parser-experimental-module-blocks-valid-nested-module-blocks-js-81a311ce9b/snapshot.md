## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,14] {[15,16] name[19,25] {[26,27] export[32,38] name[39,42] name[43,46] =[47,48] string[49,54|50,53]="foo" ;[54,55] }[58,59] ;[59,60] }[61,62] ;[62,63] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
