## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,14] ;[14,15] const[16,21] name[22,32] =[33,34] num[35,36] ;[36,37] const[38,43] name[44,56] =[57,58] num[59,60] ;[60,61] const[62,67] name[68,79] =[80,81] num[82,83] ;[83,84] export[85,91] name[92,95] name[96,101] =[102,103] name[104,110] [[110,111] ([111,112] name[112,117] <</>>/>>>[118,120] name[121,131] )[131,132] +/-[133,134] name[135,147] ][147,148] ;[148,149] export[150,156] name[157,160] name[161,173] =[174,175] name[176,182] [[182,183] ([183,184] name[184,189] <</>>/>>>[190,192] name[193,203] )[203,204] +/-[205,206] name[207,211] +/-[212,213] name[214,225] ][225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,10] name="SIZE"
      init: Literal[13,14] value=4 raw="4"
  body[1]: VariableDeclaration[16,37] kind="const"
    declarations: VariableDeclarator[22,36]
      id: Identifier[22,32] name="SIZE_SHIFT"
      init: Literal[35,36] value=2 raw="2"
  body[2]: VariableDeclaration[38,61] kind="const"
    declarations: VariableDeclarator[44,60]
      id: Identifier[44,56] name="START_OFFSET"
      init: Literal[59,60] value=0 raw="0"
  body[3]: VariableDeclaration[62,84] kind="const"
    declarations: VariableDeclarator[68,83]
      id: Identifier[68,79] name="TYPE_OFFSET"
      init: Literal[82,83] value=1 raw="1"
  body[4]: ExportNamedDeclaration[85,149]
    declaration: VariableDeclaration[92,149] kind="let"
      declarations: VariableDeclarator[96,148]
        id: Identifier[96,101] name="start"
        init: MemberExpression[104,148] computed
          object: Identifier[104,110] name="buffer"
          property: BinaryExpression[111,147] operator="+"
            left: BinaryExpression[112,131] operator="<<"
              left: Identifier[112,117] name="index"
              right: Identifier[121,131] name="SIZE_SHIFT"
            right: Identifier[135,147] name="START_OFFSET"
  body[5]: ExportNamedDeclaration[150,227]
    declaration: VariableDeclaration[157,227] kind="let"
      declarations: VariableDeclarator[161,226]
        id: Identifier[161,173] name="previousType"
        init: MemberExpression[176,226] computed
          object: Identifier[176,182] name="buffer"
          property: BinaryExpression[183,225] operator="+"
            left: BinaryExpression[183,211] operator="-"
              left: BinaryExpression[184,203] operator="<<"
                left: Identifier[184,189] name="index"
                right: Identifier[193,203] name="SIZE_SHIFT"
              right: Identifier[207,211] name="SIZE"
            right: Identifier[214,225] name="TYPE_OFFSET"
```

## prints {"mode":"beautify"}: code

```
const SIZE = 4;
const SIZE_SHIFT = 2;
const START_OFFSET = 0;
const TYPE_OFFSET = 1;
export let start = buffer[(index << SIZE_SHIFT) + START_OFFSET];
export let previousType = buffer[(index << SIZE_SHIFT) - SIZE + TYPE_OFFSET];
```

## prints {"mode":"minify"}: code

```
const SIZE=4;const SIZE_SHIFT=2;const START_OFFSET=0;const TYPE_OFFSET=1;export let start=buffer[(index<<SIZE_SHIFT)+START_OFFSET];export let previousType=buffer[(index<<SIZE_SHIFT)-SIZE+TYPE_OFFSET];
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export let start=buffer[index<<2];export let previousType=buffer[(index<<2)-3];
```

## prints {"mode":"copy"}: code

```
const SIZE = 4; const SIZE_SHIFT = 2; const START_OFFSET = 0; const TYPE_OFFSET = 1; export let start = buffer[(index << SIZE_SHIFT) + START_OFFSET]; export let previousType = buffer[(index << SIZE_SHIFT) - SIZE + TYPE_OFFSET];

```
