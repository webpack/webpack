## tokenizes: tokens

```
import[0,6] {[7,8] name[11,28] ,[28,29] name[32,43] ,[43,44] name[47,61] ,[61,62] name[65,74] ,[74,75] name[78,82] ,[82,83] name[86,95] ,[95,96] name[99,106] ,[106,107] name[110,133] }[134,135] name[136,140] string[141,144|142,143]="." ;[144,145] import[146,152] {[153,154] name[154,160] ,[160,161] name[162,169] }[169,170] name[171,175] string[176,179|177,178]="." ;[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="module"
  body[0]: ImportDeclaration[0,145]
    specifiers[0]: ImportSpecifier[11,28]
      imported: Identifier[11,28] name="runTaskForChanged"
      local: Identifier[11,28] name="runTaskForChanged"
    specifiers[1]: ImportSpecifier[32,43]
      imported: Identifier[32,43] name="description"
      local: Identifier[32,43] name="description"
    specifiers[2]: ImportSpecifier[47,61]
      imported: Identifier[47,61] name="someOtherLabel"
      local: Identifier[47,61] name="someOtherLabel"
    specifiers[3]: ImportSpecifier[65,74]
      imported: Identifier[65,74] name="thatMakes"
      local: Identifier[65,74] name="thatMakes"
    specifiers[4]: ImportSpecifier[78,82]
      imported: Identifier[78,82] name="itGo"
      local: Identifier[78,82] name="itGo"
    specifiers[5]: ImportSpecifier[86,95]
      imported: Identifier[86,95] name="multiLine"
      local: Identifier[86,95] name="multiLine"
    specifiers[6]: ImportSpecifier[99,106]
      imported: Identifier[99,106] name="andMore"
      local: Identifier[99,106] name="andMore"
    specifiers[7]: ImportSpecifier[110,133]
      imported: Identifier[110,133] name="soWeCanGetItTo80Columns"
      local: Identifier[110,133] name="soWeCanGetItTo80Columns"
    source: Literal[141,144] value="." raw="'.'"
  body[1]: ImportDeclaration[146,180]
    specifiers[0]: ImportSpecifier[154,160]
      imported: Identifier[154,160] name="fitsIn"
      local: Identifier[154,160] name="fitsIn"
    specifiers[1]: ImportSpecifier[162,169]
      imported: Identifier[162,169] name="oneLine"
      local: Identifier[162,169] name="oneLine"
    source: Literal[176,179] value="." raw="'.'"
```

## prints {"mode":"beautify"}: code

```
import {
  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns
} from ".";
import { fitsIn, oneLine } from ".";
```

## prints {"mode":"minify"}: code

```
import{runTaskForChanged,description,someOtherLabel,thatMakes,itGo,multiLine,andMore,soWeCanGetItTo80Columns}from".";import{fitsIn,oneLine}from".";
```

## prints {"mode":"copy"}: code

```
import {
  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns
} from '.';
import {fitsIn, oneLine} from '.';

```
