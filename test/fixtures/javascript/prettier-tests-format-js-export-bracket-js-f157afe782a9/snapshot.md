## tokenizes: tokens

```
const[0,5] {[6,7] name[9,26] ,[26,27] name[30,41] ,[41,42] name[45,59] ,[59,60] name[63,72] ,[72,73] name[76,80] ,[80,81] name[84,93] ,[93,94] name[97,104] ,[104,105] name[108,131] ,[131,132] name[132,138] ,[138,139] name[140,147] }[147,148] =[149,150] {[151,152] }[152,153] export[154,160] {[161,162] name[165,182] ,[182,183] name[186,197] ,[197,198] name[201,215] ,[215,216] name[219,228] ,[228,229] name[232,236] ,[236,237] name[240,249] ,[249,250] name[253,260] ,[260,261] name[264,287] }[288,289] ;[289,290] export[291,297] {[298,299] name[299,305] ,[305,306] name[307,314] }[314,315] ;[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body[0]: VariableDeclaration[0,153] kind="const"
    declarations: VariableDeclarator[6,153]
      id: ObjectPattern[6,148]
        properties[0]: Property[9,26] shorthand kind="init"
          key: Identifier[9,26] name="runTaskForChanged"
          value: Identifier[9,26] name="runTaskForChanged"
        properties[1]: Property[30,41] shorthand kind="init"
          key: Identifier[30,41] name="description"
          value: Identifier[30,41] name="description"
        properties[2]: Property[45,59] shorthand kind="init"
          key: Identifier[45,59] name="someOtherLabel"
          value: Identifier[45,59] name="someOtherLabel"
        properties[3]: Property[63,72] shorthand kind="init"
          key: Identifier[63,72] name="thatMakes"
          value: Identifier[63,72] name="thatMakes"
        properties[4]: Property[76,80] shorthand kind="init"
          key: Identifier[76,80] name="itGo"
          value: Identifier[76,80] name="itGo"
        properties[5]: Property[84,93] shorthand kind="init"
          key: Identifier[84,93] name="multiLine"
          value: Identifier[84,93] name="multiLine"
        properties[6]: Property[97,104] shorthand kind="init"
          key: Identifier[97,104] name="andMore"
          value: Identifier[97,104] name="andMore"
        properties[7]: Property[108,131] shorthand kind="init"
          key: Identifier[108,131] name="soWeCanGetItTo80Columns"
          value: Identifier[108,131] name="soWeCanGetItTo80Columns"
        properties[8]: Property[132,138] shorthand kind="init"
          key: Identifier[132,138] name="fitsIn"
          value: Identifier[132,138] name="fitsIn"
        properties[9]: Property[140,147] shorthand kind="init"
          key: Identifier[140,147] name="oneLine"
          value: Identifier[140,147] name="oneLine"
      init: ObjectExpression[151,153]
  body[1]: ExportNamedDeclaration[154,290]
    specifiers[0]: ExportSpecifier[165,182]
      local: Identifier[165,182] name="runTaskForChanged"
      exported: Identifier[165,182] name="runTaskForChanged"
    specifiers[1]: ExportSpecifier[186,197]
      local: Identifier[186,197] name="description"
      exported: Identifier[186,197] name="description"
    specifiers[2]: ExportSpecifier[201,215]
      local: Identifier[201,215] name="someOtherLabel"
      exported: Identifier[201,215] name="someOtherLabel"
    specifiers[3]: ExportSpecifier[219,228]
      local: Identifier[219,228] name="thatMakes"
      exported: Identifier[219,228] name="thatMakes"
    specifiers[4]: ExportSpecifier[232,236]
      local: Identifier[232,236] name="itGo"
      exported: Identifier[232,236] name="itGo"
    specifiers[5]: ExportSpecifier[240,249]
      local: Identifier[240,249] name="multiLine"
      exported: Identifier[240,249] name="multiLine"
    specifiers[6]: ExportSpecifier[253,260]
      local: Identifier[253,260] name="andMore"
      exported: Identifier[253,260] name="andMore"
    specifiers[7]: ExportSpecifier[264,287]
      local: Identifier[264,287] name="soWeCanGetItTo80Columns"
      exported: Identifier[264,287] name="soWeCanGetItTo80Columns"
  body[2]: ExportNamedDeclaration[291,316]
    specifiers[0]: ExportSpecifier[299,305]
      local: Identifier[299,305] name="fitsIn"
      exported: Identifier[299,305] name="fitsIn"
    specifiers[1]: ExportSpecifier[307,314]
      local: Identifier[307,314] name="oneLine"
      exported: Identifier[307,314] name="oneLine"
```

## prints {"mode":"beautify"}: code

```
const {
  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns,
  fitsIn,
  oneLine
} =
  {};
export {
  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns
};
export { fitsIn, oneLine };
```

## prints {"mode":"minify"}: code

```
const{runTaskForChanged,description,someOtherLabel,thatMakes,itGo,multiLine,andMore,soWeCanGetItTo80Columns,fitsIn,oneLine}={};export{runTaskForChanged,description,someOtherLabel,thatMakes,itGo,multiLine,andMore,soWeCanGetItTo80Columns};export{fitsIn,oneLine};
```

## prints {"mode":"copy"}: code

```
const {  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns,fitsIn, oneLine} = {}
export {
  runTaskForChanged,
  description,
  someOtherLabel,
  thatMakes,
  itGo,
  multiLine,
  andMore,
  soWeCanGetItTo80Columns
};
export {fitsIn, oneLine};

```
