## tokenizes: tokens

```
name[0,4] ([4,5] string[5,8|6,7]="a" ,[8,9] ,[10,11] string[12,15|13,14]="b" )[15,16] ;[16,17] name[18,21] ([21,22] string[22,74|23,73]="looooooooooooooooooooooooooooooooooooooooooooooong" ,[74,75] ,[76,77] string[78,130|79,129]="looooooooooooooooooooooooooooooooooooooooooooooong" )[130,131] ;[131,132] name[133,136] ([136,137] string[137,140|138,139]="a" ,[140,141] comment[146,149|148,149|146,148]// ,[154,155] string[156,159|157,158]="b" )[159,160] ;[160,161] name[162,165] ([165,166] string[166,169|167,168]="a" ,[169,170] comment[171,184|173,182|171,173]/* ,[184,185] string[186,189|187,188]="b" )[189,190] ;[190,191] end=192
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:10)
```
