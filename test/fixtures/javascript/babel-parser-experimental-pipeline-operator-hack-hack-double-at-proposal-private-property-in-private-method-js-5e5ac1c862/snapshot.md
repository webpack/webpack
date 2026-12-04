## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[16,25|17,25]="property" ;[25,26] privateId[30,37|31,37]="method" ([38,39] )[39,40] {[41,42] name[47,52] |[53,54] </>/<=/>=[54,55] this[56,60] .[60,61] privateId[61,70|62,70]="property" +/-[71,72] error[73,73]:invalid-or-unexpected-token end=73
```

## parses: tree

```
undefined
```

## parses: errors

```
error[54,55]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:11)
```
