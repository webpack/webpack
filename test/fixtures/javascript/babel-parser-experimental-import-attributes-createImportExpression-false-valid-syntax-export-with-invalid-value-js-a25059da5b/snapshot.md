## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,34|25,33]="foo.json" with[35,39] {[40,41] name[42,46] :[46,47] string[48,54|49,53]="json" ,[54,55] name[56,60] :[60,61] true[62,66] ,[66,67] name[68,79] :[79,80] num[81,82] }[83,84] ;[84,85] end=86
```

## parses: tree

```
undefined
```

## parses: errors

```
error[62,66]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:62)
```
