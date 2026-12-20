## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] const[32,37] name[38,40] =[41,42] name[43,44] ;[44,45] export[46,52] const[53,58] name[59,61] =[62,63] name[64,65] ;[65,66] export[67,73] const[74,79] name[80,82] =[83,84] name[85,86] ;[86,87] export[88,94] const[95,100] name[101,103] =[104,105] name[106,107] ;[107,108] export[109,115] const[116,121] name[122,124] =[125,126] name[127,128] ;[128,129] export[130,136] const[137,142] name[143,145] =[146,147] name[148,149] ;[149,150] export[151,157] const[158,163] name[164,166] =[167,168] name[169,170] ;[170,171] export[172,178] const[179,184] name[185,187] =[188,189] name[190,191] ;[191,192] export[193,199] const[200,205] name[206,208] =[209,210] name[211,212] ;[212,213] export[214,220] const[221,226] name[227,229] =[230,231] name[232,233] ;[233,234] export[235,241] const[242,247] name[248,251] =[252,253] name[254,255] ;[255,256] export[257,263] const[264,269] name[270,273] =[274,275] name[276,277] ;[277,278] export[279,285] const[286,291] name[292,295] =[296,297] name[298,299] ;[299,300] export[301,307] const[308,313] name[314,317] =[318,319] name[320,321] ;[321,322] export[323,329] const[330,335] name[336,339] =[340,341] name[342,343] ;[343,344] export[345,351] const[352,357] name[358,361] =[362,363] name[364,365] ;[365,366] export[367,373] const[374,379] name[380,383] =[384,385] name[386,387] ;[387,388] export[389,395] const[396,401] name[402,405] =[406,407] name[408,409] ;[409,410] export[411,417] const[418,423] name[424,427] =[428,429] name[430,431] ;[431,432] export[433,439] const[440,445] name[446,449] =[450,451] name[452,453] ;[453,454] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,45]
    declaration: VariableDeclaration[32,45] kind="const"
      declarations: VariableDeclarator[38,44]
        id: Identifier[38,40] name="x0"
        init: Identifier[43,44] name="a"
  body[2]: ExportNamedDeclaration[46,66]
    declaration: VariableDeclaration[53,66] kind="const"
      declarations: VariableDeclarator[59,65]
        id: Identifier[59,61] name="x1"
        init: Identifier[64,65] name="a"
  body[3]: ExportNamedDeclaration[67,87]
    declaration: VariableDeclaration[74,87] kind="const"
      declarations: VariableDeclarator[80,86]
        id: Identifier[80,82] name="x2"
        init: Identifier[85,86] name="a"
  body[4]: ExportNamedDeclaration[88,108]
    declaration: VariableDeclaration[95,108] kind="const"
      declarations: VariableDeclarator[101,107]
        id: Identifier[101,103] name="x3"
        init: Identifier[106,107] name="a"
  body[5]: ExportNamedDeclaration[109,129]
    declaration: VariableDeclaration[116,129] kind="const"
      declarations: VariableDeclarator[122,128]
        id: Identifier[122,124] name="x4"
        init: Identifier[127,128] name="a"
  body[6]: ExportNamedDeclaration[130,150]
    declaration: VariableDeclaration[137,150] kind="const"
      declarations: VariableDeclarator[143,149]
        id: Identifier[143,145] name="x5"
        init: Identifier[148,149] name="a"
  body[7]: ExportNamedDeclaration[151,171]
    declaration: VariableDeclaration[158,171] kind="const"
      declarations: VariableDeclarator[164,170]
        id: Identifier[164,166] name="x6"
        init: Identifier[169,170] name="a"
  body[8]: ExportNamedDeclaration[172,192]
    declaration: VariableDeclaration[179,192] kind="const"
      declarations: VariableDeclarator[185,191]
        id: Identifier[185,187] name="x7"
        init: Identifier[190,191] name="a"
  body[9]: ExportNamedDeclaration[193,213]
    declaration: VariableDeclaration[200,213] kind="const"
      declarations: VariableDeclarator[206,212]
        id: Identifier[206,208] name="x8"
        init: Identifier[211,212] name="a"
  body[10]: ExportNamedDeclaration[214,234]
    declaration: VariableDeclaration[221,234] kind="const"
      declarations: VariableDeclarator[227,233]
        id: Identifier[227,229] name="x9"
        init: Identifier[232,233] name="a"
  body[11]: ExportNamedDeclaration[235,256]
    declaration: VariableDeclaration[242,256] kind="const"
      declarations: VariableDeclarator[248,255]
        id: Identifier[248,251] name="x10"
        init: Identifier[254,255] name="a"
  body[12]: ExportNamedDeclaration[257,278]
    declaration: VariableDeclaration[264,278] kind="const"
      declarations: VariableDeclarator[270,277]
        id: Identifier[270,273] name="x11"
        init: Identifier[276,277] name="a"
  body[13]: ExportNamedDeclaration[279,300]
    declaration: VariableDeclaration[286,300] kind="const"
      declarations: VariableDeclarator[292,299]
        id: Identifier[292,295] name="x12"
        init: Identifier[298,299] name="a"
  body[14]: ExportNamedDeclaration[301,322]
    declaration: VariableDeclaration[308,322] kind="const"
      declarations: VariableDeclarator[314,321]
        id: Identifier[314,317] name="x13"
        init: Identifier[320,321] name="a"
  body[15]: ExportNamedDeclaration[323,344]
    declaration: VariableDeclaration[330,344] kind="const"
      declarations: VariableDeclarator[336,343]
        id: Identifier[336,339] name="x14"
        init: Identifier[342,343] name="a"
  body[16]: ExportNamedDeclaration[345,366]
    declaration: VariableDeclaration[352,366] kind="const"
      declarations: VariableDeclarator[358,365]
        id: Identifier[358,361] name="x15"
        init: Identifier[364,365] name="a"
  body[17]: ExportNamedDeclaration[367,388]
    declaration: VariableDeclaration[374,388] kind="const"
      declarations: VariableDeclarator[380,387]
        id: Identifier[380,383] name="x16"
        init: Identifier[386,387] name="a"
  body[18]: ExportNamedDeclaration[389,410]
    declaration: VariableDeclaration[396,410] kind="const"
      declarations: VariableDeclarator[402,409]
        id: Identifier[402,405] name="x17"
        init: Identifier[408,409] name="a"
  body[19]: ExportNamedDeclaration[411,432]
    declaration: VariableDeclaration[418,432] kind="const"
      declarations: VariableDeclarator[424,431]
        id: Identifier[424,427] name="x18"
        init: Identifier[430,431] name="a"
  body[20]: ExportNamedDeclaration[433,454]
    declaration: VariableDeclaration[440,454] kind="const"
      declarations: VariableDeclarator[446,453]
        id: Identifier[446,449] name="x19"
        init: Identifier[452,453] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export const x0 = a;
export const x1 = a;
export const x2 = a;
export const x3 = a;
export const x4 = a;
export const x5 = a;
export const x6 = a;
export const x7 = a;
export const x8 = a;
export const x9 = a;
export const x10 = a;
export const x11 = a;
export const x12 = a;
export const x13 = a;
export const x14 = a;
export const x15 = a;
export const x16 = a;
export const x17 = a;
export const x18 = a;
export const x19 = a;
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export const x0=a;export const x1=a;export const x2=a;export const x3=a;export const x4=a;export const x5=a;export const x6=a;export const x7=a;export const x8=a;export const x9=a;export const x10=a;export const x11=a;export const x12=a;export const x13=a;export const x14=a;export const x15=a;export const x16=a;export const x17=a;export const x18=a;export const x19=a;
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export const x0 = a;
export const x1 = a;
export const x2 = a;
export const x3 = a;
export const x4 = a;
export const x5 = a;
export const x6 = a;
export const x7 = a;
export const x8 = a;
export const x9 = a;
export const x10 = a;
export const x11 = a;
export const x12 = a;
export const x13 = a;
export const x14 = a;
export const x15 = a;
export const x16 = a;
export const x17 = a;
export const x18 = a;
export const x19 = a;

```
