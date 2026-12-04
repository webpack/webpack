## tokenizes: tokens

```
comment[0,102|2,102|0,2]// name[104,108] name[109,110] =[111,112] name[113,119] ;[119,120] name[121,128] name[129,135] string[136,142|137,141]="test" {[143,144] import[147,153] name[154,158] {[159,160] name[161,172] }[173,174] name[175,179] string[180,193|181,192]="json-schema" ;[193,194] import[197,203] {[204,205] name[206,209] }[210,211] name[212,216] string[217,222|218,221]="baz" ;[222,223] export[226,232] {[233,234] name[235,241] }[242,243] name[244,248] string[249,254|250,253]="baz" ;[254,255] name[258,261] name[262,265] :[265,266] name[267,278] ;[278,279] comment[282,319|284,319|282,284]// name[322,325] name[326,329] :[329,330] name[331,332] ;[332,333] }[334,335] name[337,344] name[345,351] string[352,368|353,367]="test/submodule" {[369,370] import[373,379] name[380,384] {[385,386] name[387,398] }[399,400] name[401,405] string[406,419|407,418]="json-schema" ;[419,420] import[423,429] {[430,431] name[432,435] }[436,437] name[438,442] string[443,448|444,447]="baz" ;[448,449] export[452,458] {[459,460] name[461,467] }[468,469] name[470,474] string[475,480|476,479]="baz" ;[480,481] name[484,487] name[488,491] :[491,492] name[493,504] ;[504,505] }[506,507] end=508
```

## parses: tree

```
undefined
```

## parses: errors

```
error[109,110]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:5)
```
