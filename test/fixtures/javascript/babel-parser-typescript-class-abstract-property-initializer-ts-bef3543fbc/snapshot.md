## tokenizes: tokens

```
name[0,8] class[9,14] name[15,18] {[19,20] name[23,31] name[32,36] =[37,38] num[39,40] name[43,51] [[52,53] name[53,56] .[56,57] name[57,60] ][60,61] =[62,63] num[64,65] name[68,76] [[77,78] name[78,81] ][81,82] =[83,84] num[85,86] name[89,97] num[98,99] =[100,101] num[102,103] name[106,114] string[115,118|116,117]="c" =[119,120] num[121,122] }[123,124] end=125
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
