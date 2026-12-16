## tokenizes: tokens

```
import[0,6] {[7,8] }[9,10] name[11,15] string[16,35|17,34]="@types/googlemaps" ;[35,36] import[37,43] string[44,47|45,46]="a" ;[47,48] import[49,55] comment[56,69|58,67|56,58]/* string[70,73|71,72]="a" ;[73,74] import[75,81] comment[82,92|84,92|82,84]// string[93,96|94,95]="a" ;[96,97] import[98,104] {[105,106] comment[107,120|109,118|107,109]/* }[121,122] name[123,127] string[128,131|129,130]="a" ;[131,132] import[133,139] comment[140,153|142,151|140,142]/* {[154,155] }[155,156] name[157,161] string[162,165|163,164]="a" ;[165,166] import[167,173] {[174,175] }[175,176] comment[177,190|179,188|177,179]/* name[191,195] string[196,199|197,198]="a" ;[199,200] import[201,207] {[208,209] }[209,210] name[211,215] comment[216,229|218,227|216,218]/* string[230,233|231,232]="a" ;[233,234] import[235,241] comment[242,255|244,253|242,244]/* {[256,257] comment[257,270|259,268|257,259]/* }[270,271] comment[272,285|274,283|272,274]/* name[286,290] comment[291,304|293,302|291,293]/* string[305,308|306,307]="a" ;[308,309] import[310,316] {[317,318] comment[321,331|323,331|321,323]// }[332,333] name[334,338] string[339,342|340,341]="a" ;[342,343] import[344,350] comment[351,361|353,361|351,353]// {[362,363] }[363,364] name[365,369] string[370,373|371,372]="a" ;[373,374] import[375,381] {[382,383] }[383,384] comment[385,395|387,395|385,387]// name[396,400] string[401,404|402,403]="a" ;[404,405] import[406,412] {[413,414] }[414,415] name[416,420] comment[421,431|423,431|421,423]// string[432,435|433,434]="a" ;[435,436] import[437,443] comment[444,454|446,454|444,446]// {[455,456] comment[457,467|459,467|457,459]// }[468,469] comment[470,480|472,480|470,472]// name[481,485] comment[486,496|488,496|486,488]// string[497,500|498,499]="a" ;[500,501] import[503,509] comment[510,520|512,520|510,512]// string[521,524|522,523]="a" ;[524,525] import[526,532] {[533,534] }[534,535] name[536,540] comment[541,566|543,566|541,543]// string[567,570|568,569]="a" ;[570,571] import[572,578] {[579,580] }[580,581] name[582,586] comment[587,615|589,613|587,589]/* string[616,619|617,618]="a" ;[619,620] import[621,627] {[628,629] }[629,630] name[631,635] comment[636,669|638,669|636,638]// string[670,673|671,672]="a" ;[673,674] import[675,681] {[682,683] }[683,684] name[685,689] comment[690,726|692,724|690,692]/* string[727,730|728,729]="a" ;[730,731] import[733,739] comment[740,765|742,765|740,742]// string[766,769|767,768]="a" ;[769,770] import[771,777] comment[778,806|780,804|778,780]/* string[807,810|808,809]="a" ;[810,811] import[812,818] comment[819,852|821,852|819,821]// string[853,856|854,855]="a" ;[856,857] import[858,864] comment[865,901|867,899|865,867]/* string[902,905|903,904]="a" ;[905,906] end=907
```

## parses: tree

```
Program[0,907] sourceType="module"
  body[0]: ImportDeclaration[0,36]
    source: Literal[16,35] value="@types/googlemaps" raw="'@types/googlemaps'"
  body[1]: ImportDeclaration[37,48]
    source: Literal[44,47] value="a" raw="'a'"
  body[2]: ImportDeclaration[49,74]
    source: Literal[70,73] value="a" raw="'a'"
  body[3]: ImportDeclaration[75,97]
    source: Literal[93,96] value="a" raw="'a'"
  body[4]: ImportDeclaration[98,132]
    source: Literal[128,131] value="a" raw="'a'"
  body[5]: ImportDeclaration[133,166]
    source: Literal[162,165] value="a" raw="'a'"
  body[6]: ImportDeclaration[167,200]
    source: Literal[196,199] value="a" raw="'a'"
  body[7]: ImportDeclaration[201,234]
    source: Literal[230,233] value="a" raw="'a'"
  body[8]: ImportDeclaration[235,309]
    source: Literal[305,308] value="a" raw="'a'"
  body[9]: ImportDeclaration[310,343]
    source: Literal[339,342] value="a" raw="'a'"
  body[10]: ImportDeclaration[344,374]
    source: Literal[370,373] value="a" raw="'a'"
  body[11]: ImportDeclaration[375,405]
    source: Literal[401,404] value="a" raw="'a'"
  body[12]: ImportDeclaration[406,436]
    source: Literal[432,435] value="a" raw="'a'"
  body[13]: ImportDeclaration[437,501]
    source: Literal[497,500] value="a" raw="'a'"
  body[14]: ImportDeclaration[503,525]
    source: Literal[521,524] value="a" raw="'a'"
  body[15]: ImportDeclaration[526,571]
    source: Literal[567,570] value="a" raw="'a'"
  body[16]: ImportDeclaration[572,620]
    source: Literal[616,619] value="a" raw="'a'"
  body[17]: ImportDeclaration[621,674]
    source: Literal[670,673] value="a" raw="'a'"
  body[18]: ImportDeclaration[675,731]
    source: Literal[727,730] value="a" raw="'a'"
  body[19]: ImportDeclaration[733,770]
    source: Literal[766,769] value="a" raw="'a'"
  body[20]: ImportDeclaration[771,811]
    source: Literal[807,810] value="a" raw="'a'"
  body[21]: ImportDeclaration[812,857]
    source: Literal[853,856] value="a" raw="'a'"
  body[22]: ImportDeclaration[858,906]
    source: Literal[902,905] value="a" raw="'a'"
```

## prints {"mode":"beautify"}: code

```
import "@types/googlemaps";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";
import "a";

import "a";
import "a";
import "a";
import "a";
import "a";

import "a";
import "a";
import "a";
import "a";
```

## prints {"mode":"minify"}: code

```
import"@types/googlemaps";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";import"a";
```

## prints {"mode":"copy"}: code

```
import { } from '@types/googlemaps';
import 'a';
import /* comment */ 'a';
import // comment
'a';
import { /* comment */ } from 'a';
import /* comment */ {} from 'a';
import {} /* comment */ from 'a';
import {} from /* comment */ 'a';
import /* comment */ {/* comment */} /* comment */ from /* comment */ 'a';
import {
  // comment
} from 'a';
import // comment
{} from 'a';
import {}
// comment
from 'a';
import {} from
// comment
'a';
import
// comment
{
// comment
}
// comment
from
// comment
'a';

import // {} from
'a';
import {} from // comment ends with from
'a';
import {} from /* comment ends with from */ 'a';
import {} from // comment not ends with from ___
'a';
import {} from /* comment not ends with from ___ */ 'a';

import // comment ends with from
'a';
import /* comment ends with from */ 'a';
import // comment not ends with from ___
'a';
import /* comment not ends with from ___ */ 'a';

```
