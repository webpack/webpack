## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] ...[13,16] [[16,17] string[17,22|18,21]="foo" ,[22,23] {[24,25] with[26,30] :[30,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" }[47,48] }[49,50] ][50,51] )[51,52] ;[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
