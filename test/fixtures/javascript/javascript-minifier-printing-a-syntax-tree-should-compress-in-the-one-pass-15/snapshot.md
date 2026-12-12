## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ([11,12] )[12,13] ,[13,14] name[15,16] =[17,18] num[19,20] ;[20,21] const[22,27] {[28,29] name[30,31] ,[31,32] name[33,34] :[34,35] [[36,37] name[37,38] =[39,40] num[41,42] ,[42,43] ...[44,47] name[47,48] ][48,49] }[50,51] =[52,53] name[54,55] ;[55,56] const[57,62] name[63,64] =[65,66] num[67,68] ;[68,69] name[70,71] =[72,73] num[74,75] ;[75,76] const[77,82] name[83,84] =[85,86] num[87,88] ;[88,89] name[90,91] ++/--[91,93] ;[93,94] const[95,100] name[101,102] =[103,104] num[105,106] ;[106,107] [[108,109] name[109,110] ][110,111] =[112,113] [[114,115] ][115,116] ;[116,117] const[118,123] name[124,125] =[126,127] num[128,129] ;[129,130] ([131,132] {[132,133] name[134,135] }[136,137] =[138,139] {[140,141] }[141,142] )[142,143] ;[143,144] const[145,150] name[151,152] =[153,154] num[155,156] ;[156,157] for[158,161] ([162,163] name[163,164] name[165,167] name[168,169] )[169,170] ;[170,171] export[172,178] const[179,184] name[185,187] =[188,189] num[190,191] ;[191,192] for[193,196] ([197,198] const[198,203] name[204,205] name[206,208] name[209,210] )[210,211] name[212,213] ([213,214] name[214,215] ,[215,216] name[217,218] ,[218,219] name[220,221] ,[221,222] name[223,224] ,[224,225] name[226,227] ,[227,228] name[229,230] ,[230,231] name[232,233] ,[233,234] name[235,236] ,[236,237] name[238,239] ,[239,240] name[241,242] )[242,243] ;[243,244] while[245,250] ([251,252] true[252,256] )[256,257] name[258,259] ([259,260] )[260,261] ;[261,262] while[263,268] ([269,270] comment[270,278|272,276|270,272]/* true[279,283] )[283,284] name[285,286] ([286,287] )[287,288] ;[288,289] while[290,295] ([296,297] name[297,298] )[298,299] name[300,301] ([301,302] )[302,303] end=303
```

## parses: tree

```
Program[0,303] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations[0]: VariableDeclarator[6,13]
      id: Identifier[6,7] name="a"
      init: CallExpression[10,13]
        callee: Identifier[10,11] name="g"
    declarations[1]: VariableDeclarator[15,20]
      id: Identifier[15,16] name="b"
      init: Literal[19,20] value=1 raw="1"
  body[1]: VariableDeclaration[22,56] kind="const"
    declarations: VariableDeclarator[28,55]
      id: ObjectPattern[28,51]
        properties[0]: Property[30,31] shorthand kind="init"
          key: Identifier[30,31] name="x"
          value: Identifier[30,31] name="x"
        properties[1]: Property[33,49] kind="init"
          key: Identifier[33,34] name="y"
          value: ArrayPattern[36,49]
            elements[0]: AssignmentPattern[37,42]
              left: Identifier[37,38] name="z"
              right: Literal[41,42] value=1 raw="1"
            elements[1]: RestElement[44,48]
              argument: Identifier[47,48] name="r"
      init: Identifier[54,55] name="a"
  body[2]: VariableDeclaration[57,69] kind="const"
    declarations: VariableDeclarator[63,68]
      id: Identifier[63,64] name="c"
      init: Literal[67,68] value=1 raw="1"
  body[3]: ExpressionStatement[70,76]
    expression: AssignmentExpression[70,75] operator="="
      left: Identifier[70,71] name="c"
      right: Literal[74,75] value=2 raw="2"
  body[4]: VariableDeclaration[77,89] kind="const"
    declarations: VariableDeclarator[83,88]
      id: Identifier[83,84] name="d"
      init: Literal[87,88] value=1 raw="1"
  body[5]: ExpressionStatement[90,94]
    expression: UpdateExpression[90,93] operator="++"
      argument: Identifier[90,91] name="d"
  body[6]: VariableDeclaration[95,107] kind="const"
    declarations: VariableDeclarator[101,106]
      id: Identifier[101,102] name="e"
      init: Literal[105,106] value=1 raw="1"
  body[7]: ExpressionStatement[108,117]
    expression: AssignmentExpression[108,116] operator="="
      left: ArrayPattern[108,111]
        elements: Identifier[109,110] name="e"
      right: ArrayExpression[114,116]
  body[8]: VariableDeclaration[118,130] kind="const"
    declarations: VariableDeclarator[124,129]
      id: Identifier[124,125] name="k"
      init: Literal[128,129] value=1 raw="1"
  body[9]: ExpressionStatement[131,144]
    expression: AssignmentExpression[132,142] operator="="
      left: ObjectPattern[132,137]
        properties: Property[134,135] shorthand kind="init"
          key: Identifier[134,135] name="k"
          value: Identifier[134,135] name="k"
      right: ObjectExpression[140,142]
  body[10]: VariableDeclaration[145,157] kind="const"
    declarations: VariableDeclarator[151,156]
      id: Identifier[151,152] name="m"
      init: Literal[155,156] value=1 raw="1"
  body[11]: ForOfStatement[158,171]
    left: Identifier[163,164] name="m"
    right: Identifier[168,169] name="a"
    body: EmptyStatement[170,171]
  body[12]: ExportNamedDeclaration[172,192]
    declaration: VariableDeclaration[179,192] kind="const"
      declarations: VariableDeclarator[185,191]
        id: Identifier[185,187] name="ex"
        init: Literal[190,191] value=1 raw="1"
  body[13]: ForOfStatement[193,244]
    left: VariableDeclaration[198,205] kind="const"
      declarations: VariableDeclarator[204,205]
        id: Identifier[204,205] name="i"
    right: Identifier[209,210] name="a"
    body: ExpressionStatement[212,244]
      expression: CallExpression[212,243]
        callee: Identifier[212,213] name="g"
        arguments[0]: Identifier[214,215] name="i"
        arguments[1]: Identifier[217,218] name="x"
        arguments[2]: Identifier[220,221] name="z"
        arguments[3]: Identifier[223,224] name="r"
        arguments[4]: Identifier[226,227] name="b"
        arguments[5]: Identifier[229,230] name="c"
        arguments[6]: Identifier[232,233] name="d"
        arguments[7]: Identifier[235,236] name="e"
        arguments[8]: Identifier[238,239] name="k"
        arguments[9]: Identifier[241,242] name="m"
  body[14]: WhileStatement[245,262]
    test: Literal[252,256] value=true raw="true"
    body: ExpressionStatement[258,262]
      expression: CallExpression[258,261]
        callee: Identifier[258,259] name="g"
  body[15]: WhileStatement[263,289]
    test: Literal[279,283] value=true raw="true"
    body: ExpressionStatement[285,289]
      expression: CallExpression[285,288]
        callee: Identifier[285,286] name="g"
  body[16]: WhileStatement[290,303]
    test: Identifier[297,298] name="a"
    body: ExpressionStatement[300,303]
      expression: CallExpression[300,303]
        callee: Identifier[300,301] name="g"
```

## prints {"mode":"beautify"}: code

```
const a = g(), b = 1;
const { x, y: [z = 1, ...r] } = a;
const c = 1;
c = 2;
const d = 1;
d++;
const e = 1;
[e] = [];
const k = 1;
({ k } = {});
const m = 1;
for (m of a) ;
export const ex = 1;
for (const i of a) g(i, x, z, r, b, c, d, e, k, m);
while (true) g();
while (true) g();
while (a) g();
```

## prints {"mode":"minify"}: code

```
const a=g(),b=1;const{x,y:[z=1,...r]}=a;const c=1;c=2;const d=1;d++;const e=1;[e]=[];const k=1;({k}={});const m=1;for(m of a);export const ex=1;for(const i of a)g(i,x,z,r,b,c,d,e,k,m);while(true)g();while(true)g();while(a)g();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
const o=g(),{x:c,y:[t=1,...e]}=o,n=1;n=2;const s=1;s++;const r=1;[r]=[];const a=1;({k:a}={});const i=1;for(i of o);export const ex=1;for(let f of o)g(f,c,t,e,1,n,s,r,a,i);for(;;)g();while(/*! t */1)g();while(o)g();
```

## prints {"mode":"copy"}: code

```
const a = g(), b = 1; const { x, y: [z = 1, ...r] } = a; const c = 1; c = 2; const d = 1; d++; const e = 1; [e] = []; const k = 1; ({ k } = {}); const m = 1; for (m of a); export const ex = 1; for (const i of a) g(i, x, z, r, b, c, d, e, k, m); while (true) g(); while (/*! t */ true) g(); while (a) g()
```
