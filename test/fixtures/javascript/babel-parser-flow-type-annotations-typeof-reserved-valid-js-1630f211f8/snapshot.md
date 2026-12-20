## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] :[16,17] typeof[18,24] default[25,32] =[33,34] string[35,39|36,38]="hi" ;[39,40] const[41,46] name[47,48] :[48,49] typeof[50,56] name[57,62] .[62,63] default[63,70] =[71,72] string[73,77|74,76]="hi" ;[77,78] const[80,85] name[86,87] :[87,88] typeof[89,95] name[96,99] =[100,101] string[102,106|103,105]="hi" ;[106,107] const[108,113] name[114,115] :[115,116] typeof[117,123] name[124,128] =[129,130] string[131,135|132,134]="hi" ;[135,136] const[137,142] name[143,144] :[144,145] typeof[146,152] name[153,160] =[161,162] string[163,167|164,166]="hi" ;[167,168] const[169,174] name[175,176] :[176,177] typeof[178,184] name[185,190] =[191,192] string[193,197|194,196]="hi" ;[197,198] const[199,204] name[205,206] :[206,207] typeof[208,214] false[215,220] =[221,222] string[223,227|224,226]="hi" ;[227,228] const[229,234] name[235,236] :[236,237] typeof[238,244] name[245,250] =[251,252] string[253,257|254,256]="hi" ;[257,258] const[259,264] name[265,266] :[266,267] typeof[268,274] null[275,279] =[280,281] string[282,286|283,285]="hi" ;[286,287] const[288,293] name[294,295] :[295,296] typeof[297,303] name[304,310] =[311,312] string[313,317|314,316]="hi" ;[317,318] const[319,324] name[325,326] :[326,327] typeof[328,334] name[335,341] =[342,343] string[344,348|345,347]="hi" ;[348,349] const[350,355] name[356,357] :[357,358] typeof[359,365] true[366,370] =[371,372] string[373,377|374,376]="hi" ;[377,378] const[379,384] name[385,386] :[386,387] typeof[388,394] void[395,399] =[400,401] string[402,406|403,405]="hi" ;[406,407] end=408
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Missing initializer in const declaration (2:7)
```
