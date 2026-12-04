## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] {[20,21] import[24,30] string[31,36|32,35]="foo" ;[36,37] import[40,46] {[47,48] name[49,50] }[51,52] name[53,57] string[58,63|59,62]="foo" ;[63,64] import[67,73] *[74,75] name[76,78] name[79,81] name[82,86] string[87,92|88,91]="foo" ;[92,93] import[96,102] name[103,104] =[105,106] name[107,114] ([114,115] string[115,120|116,119]="foo" )[120,121] ;[121,122] import[125,131] name[132,136] =[137,138] name[139,146] ([146,147] string[147,152|148,151]="foo" )[152,153] ;[153,154] }[155,156] end=157
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
