## tokenizes: tokens

```
comment[0,139|2,139|0,2]// name[141,146] :[146,147] {[148,149] for[152,155] ([156,157] ;[158,159] ;[159,160] )[161,162] {[163,164] continue[169,177] name[178,183] ;[183,184] }[187,188] }[189,190] end=191
```

## parses: tree

```
undefined
```

## parses: errors

```
error[169,177]:illegal-break-continue
```

## prints {"mode":"beautify"}: code

```
throws: Unsyntactic continue (5:4)
```
