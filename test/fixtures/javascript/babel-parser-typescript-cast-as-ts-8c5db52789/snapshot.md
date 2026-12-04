## tokenizes: tokens

```
name[0,1] name[2,4] name[5,6] ;[6,7] name[8,9] </>/<=/>=[10,11] name[12,13] name[14,16] name[17,24] ;[24,25] comment[26,48|28,48|26,28]// name[49,50] name[51,53] name[54,61] </>/<=/>=[62,64] name[65,66] ;[66,67] comment[68,91|70,91|68,70]// name[92,93] ==/!=/===/!==[94,97] num[98,99] name[100,102] name[103,109] ;[109,110] comment[111,134|113,134|111,113]// name[135,136] name[137,139] name[140,143] name[144,146] name[147,148] ;[148,149] name[150,151] name[152,154] name[155,162] ??[163,165] name[166,167] ;[167,168] comment[169,192|171,192|169,171]// end=193
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
