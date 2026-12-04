## tokenizes: tokens

```
import[0,6] name[7,12] ,[12,13] {[14,15] name[16,23] }[24,25] name[26,30] string[31,38|32,37]="react" ;[38,39] import[40,46] {[47,48] name[49,50] }[51,52] name[53,57] string[58,65|59,64]="react" ;[65,66] import[67,73] {[74,75] name[76,77] name[78,80] name[81,82] }[83,84] name[85,89] string[90,97|91,96]="react" ;[97,98] name[100,103] name[104,111] :[111,112] name[113,120] </>/<=/>=[120,121] {[121,122] }[122,123] </>/<=/>=[123,124] =[125,126] name[127,132] .[132,133] name[133,146] ([146,147] {[147,148] }[148,149] )[149,150] ;[150,151] name[152,155] name[156,157] :[157,158] name[159,160] =[161,162] num[163,164] ;[164,165] name[166,169] name[170,171] :[171,172] name[173,174] =[175,176] num[177,178] ;[178,179] end=180
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[104,111]:var-redeclaration error[111,112]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'Context' has already been declared (5:4)
```
