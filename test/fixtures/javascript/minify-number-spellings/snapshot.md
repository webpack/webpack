## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] [[14,15] num[15,25]=1116352408 ,[25,26] num[27,37]=3609767458 ,[37,38] num[39,49]=4294967295 ,[49,50] num[51,65]=188900966474565 ][65,66] ;[66,67] const[68,73] name[74,79] =[80,81] [[82,83] num[83,87]=255 ,[87,88] num[89,93]=16 ,[93,94] num[95,101]=15 ,[101,102] num[103,107]=15 ,[107,108] num[109,125]=72057594037927940 ][125,126] ;[126,127] const[128,133] name[134,143] =[144,145] [[146,147] num[147,166]=188900966474565 ,[166,167] num[168,177]=1000000 ][177,178] ;[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,197] .[197,198] name[198,202] ([202,203] )[203,204] ,[204,205] name[206,211] .[211,212] name[212,216] ([216,217] )[217,218] ,[218,219] name[220,229] .[229,230] name[230,234] ([234,235] )[235,236] )[236,237] ;[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,11] name="table"
      init: ArrayExpression[14,66]
        elements[0]: Literal[15,25] value=1116352408 raw="0x428A2F98"
        elements[1]: Literal[27,37] value=3609767458 raw="0XD728AE22"
        elements[2]: Literal[39,49] value=4294967295 raw="0xffffffff"
        elements[3]: Literal[51,65] value=188900966474565 raw="0xABCDEF012345"
  body[1]: VariableDeclaration[68,127] kind="const"
    declarations: VariableDeclarator[74,126]
      id: Identifier[74,79] name="small"
      init: ArrayExpression[82,126]
        elements[0]: Literal[83,87] value=255 raw="0xFF"
        elements[1]: Literal[89,93] value=16 raw="0X10"
        elements[2]: Literal[95,101] value=15 raw="0b1111"
        elements[3]: Literal[103,107] value=15 raw="0o17"
        elements[4]: Literal[109,125] value=72057594037927940 raw="0xFFFFFFFFFFFFFF"
  body[2]: VariableDeclaration[128,179] kind="const"
    declarations: VariableDeclarator[134,178]
      id: Identifier[134,143] name="separated"
      init: ArrayExpression[146,178]
        elements[0]: Literal[147,166] value=188900966474565 raw="0xAB_CD_EF_01_23_45"
        elements[1]: Literal[168,177] value=1000000 raw="1_000_000"
  body[3]: ExpressionStatement[180,238]
    expression: CallExpression[180,237]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments[0]: CallExpression[192,204]
        callee: MemberExpression[192,202]
          object: Identifier[192,197] name="table"
          property: Identifier[198,202] name="join"
      arguments[1]: CallExpression[206,218]
        callee: MemberExpression[206,216]
          object: Identifier[206,211] name="small"
          property: Identifier[212,216] name="join"
      arguments[2]: CallExpression[220,236]
        callee: MemberExpression[220,234]
          object: Identifier[220,229] name="separated"
          property: Identifier[230,234] name="join"
```

## prints {"mode":"beautify"}: code

```
const table = [1116352408, 3609767458, 4294967295, 0xabcdef012345];
const small = [255, 16, 15, 15, 72057594037927940];
const separated = [0xabcdef012345, 1e6];
console.log(table.join(), small.join(), separated.join());
```

## prints {"mode":"minify"}: code

```
const table=[0x428a2f98,0xd728ae22,0xffffffff,0xabcdef012345];const small=[255,16,15,15,0xffffffffffffff];const separated=[0xabcdef012345,1e6];console.log(table.join(),small.join(),separated.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const table=[0x428a2f98,0xd728ae22,0xffffffff,0xabcdef012345],small=[255,16,15,15,0xffffffffffffff],separated=[0xabcdef012345,1e6];console.log(table.join(),small.join(),separated.join());
```

## prints {"mode":"copy"}: code

```
const table = [0x428A2F98, 0XD728AE22, 0xffffffff, 0xABCDEF012345];
const small = [0xFF, 0X10, 0b1111, 0o17, 0xFFFFFFFFFFFFFF];
const separated = [0xAB_CD_EF_01_23_45, 1_000_000];
console.log(table.join(), small.join(), separated.join());

```
