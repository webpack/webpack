## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] [[15,16] string[16,19|17,18]="a" ,[19,20] string[20,23|21,22]="b" ][23,24] .[24,25] name[25,29] ([29,30] )[30,31] ,[31,32] name[32,33] =[33,34] name[34,40] .[40,41] name[41,45] ([45,46] string[46,50|47,49]="ab" )[50,51] .[51,52] name[52,56] ([56,57] string[57,60|58,59]="-" )[60,61] ,[61,62] name[62,63] =[63,64] name[64,70] .[70,71] name[71,75] ([75,76] {[76,77] name[77,78] :[78,79] num[79,80] ,[80,81] name[81,82] :[82,83] num[83,84] ,[84,85] num[85,86] :[86,87] num[87,88] ,[88,89] num[89,90] :[90,91] num[91,92] ,[92,93] name[93,94] :[94,95] num[95,96] }[96,97] )[97,98] ,[98,99] name[99,100] =[100,101] name[101,107] .[107,108] name[108,112] ([112,113] [[113,114] num[114,115] ,[115,116] ,[116,117] num[117,118] ][118,119] )[119,120] .[120,121] name[121,125] ([125,126] )[126,127] ,[127,128] name[128,129] =[129,130] [[130,131] num[131,132] ,[132,133] null[133,137] ,[137,138] ,[138,139] void[139,143] num[144,145] ,[145,146] string[146,149|147,148]="x" ][149,150] .[150,151] name[151,155] ([155,156] string[156,158|157,157]="" )[158,159] ,[159,160] name[160,161] =[161,162] name[162,168] .[168,169] name[169,173] ([173,174] {[174,175] [[175,176] name[176,179] ][179,180] :[180,181] num[181,182] ,[182,183] [[183,184] null[184,188] ][188,189] :[189,190] num[190,191] }[191,192] )[192,193] .[193,194] name[194,198] ([198,199] )[199,200] ,[200,201] name[201,202] =[202,203] name[203,209] .[209,210] name[210,214] ([214,215] {[215,216] name[216,225] :[225,226] num[226,227] ,[227,228] name[228,229] :[229,230] num[230,231] }[231,232] )[232,233] ,[233,234] name[234,235] =[235,236] [[236,237] name[237,238] ][238,239] .[239,240] name[240,244] ([244,245] )[245,246] ,[246,247] name[247,248] =[248,249] name[249,255] .[255,256] name[256,260] ([260,261] {[261,262] name[262,263] :[263,264] name[264,265] ([265,266] )[266,267] }[267,268] )[268,269] ,[269,270] name[270,271] =[271,272] [[272,273] num[273,276] ,[276,277] true[277,281] ][281,282] .[282,283] name[283,287] ([287,288] void[288,292] num[293,294] )[294,295] ,[295,296] name[296,297] =[297,298] name[298,304] .[304,305] name[305,309] ([309,310] {[310,311] name[311,314] name[315,316] ([316,317] )[317,318] {[318,319] }[319,320] ,[320,321] name[321,322] ([322,323] )[323,324] {[324,325] }[325,326] ,[326,327] [[327,328] string[328,339|329,338]="__proto__" ][339,340] :[340,341] num[341,342] }[342,343] )[343,344] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body: ExportNamedDeclaration[0,344]
    declaration: VariableDeclaration[7,344] kind="const"
      declarations[0]: VariableDeclarator[13,31]
        id: Identifier[13,14] name="a"
        init: CallExpression[15,31]
          callee: MemberExpression[15,29]
            object: ArrayExpression[15,24]
              elements[0]: Literal[16,19] value="a" raw="\"a\""
              elements[1]: Literal[20,23] value="b" raw="\"b\""
            property: Identifier[25,29] name="join"
      declarations[1]: VariableDeclarator[32,61]
        id: Identifier[32,33] name="b"
        init: CallExpression[34,61]
          callee: MemberExpression[34,56]
            object: CallExpression[34,51]
              callee: MemberExpression[34,45]
                object: Identifier[34,40] name="Object"
                property: Identifier[41,45] name="keys"
              arguments: Literal[46,50] value="ab" raw="\"ab\""
            property: Identifier[52,56] name="join"
          arguments: Literal[57,60] value="-" raw="\"-\""
      declarations[2]: VariableDeclarator[62,98]
        id: Identifier[62,63] name="c"
        init: CallExpression[64,98]
          callee: MemberExpression[64,75]
            object: Identifier[64,70] name="Object"
            property: Identifier[71,75] name="keys"
          arguments: ObjectExpression[76,97]
            properties[0]: Property[77,80] kind="init"
              key: Identifier[77,78] name="x"
              value: Literal[79,80] value=1 raw="1"
            properties[1]: Property[81,84] kind="init"
              key: Identifier[81,82] name="y"
              value: Literal[83,84] value=2 raw="2"
            properties[2]: Property[85,88] kind="init"
              key: Literal[85,86] value=1 raw="1"
              value: Literal[87,88] value=3 raw="3"
            properties[3]: Property[89,92] kind="init"
              key: Literal[89,90] value=0 raw="0"
              value: Literal[91,92] value=4 raw="4"
            properties[4]: Property[93,96] kind="init"
              key: Identifier[93,94] name="x"
              value: Literal[95,96] value=5 raw="5"
      declarations[3]: VariableDeclarator[99,127]
        id: Identifier[99,100] name="d"
        init: CallExpression[101,127]
          callee: MemberExpression[101,125]
            object: CallExpression[101,120]
              callee: MemberExpression[101,112]
                object: Identifier[101,107] name="Object"
                property: Identifier[108,112] name="keys"
              arguments: ArrayExpression[113,119]
                elements[0]: Literal[114,115] value=1 raw="1"
                elements[1]: null
                elements[2]: Literal[117,118] value=2 raw="2"
            property: Identifier[121,125] name="join"
      declarations[4]: VariableDeclarator[128,159]
        id: Identifier[128,129] name="e"
        init: CallExpression[130,159]
          callee: MemberExpression[130,155]
            object: ArrayExpression[130,150]
              elements[0]: Literal[131,132] value=1 raw="1"
              elements[1]: Literal[133,137] raw="null"
              elements[2]: null
              elements[3]: UnaryExpression[139,145] prefix operator="void"
                argument: Literal[144,145] value=0 raw="0"
              elements[4]: Literal[146,149] value="x" raw="\"x\""
            property: Identifier[151,155] name="join"
          arguments: Literal[156,158] raw="\"\""
      declarations[5]: VariableDeclarator[160,200]
        id: Identifier[160,161] name="f"
        init: CallExpression[162,200]
          callee: MemberExpression[162,198]
            object: CallExpression[162,193]
              callee: MemberExpression[162,173]
                object: Identifier[162,168] name="Object"
                property: Identifier[169,173] name="keys"
              arguments: ObjectExpression[174,192]
                properties[0]: Property[175,182] computed kind="init"
                  key: Identifier[176,179] name="NaN"
                  value: Literal[181,182] value=5 raw="5"
                properties[1]: Property[183,191] computed kind="init"
                  key: Literal[184,188] raw="null"
                  value: Literal[190,191] value=6 raw="6"
            property: Identifier[194,198] name="join"
      declarations[6]: VariableDeclarator[201,233]
        id: Identifier[201,202] name="g"
        init: CallExpression[203,233]
          callee: MemberExpression[203,214]
            object: Identifier[203,209] name="Object"
            property: Identifier[210,214] name="keys"
          arguments: ObjectExpression[215,232]
            properties[0]: Property[216,227] kind="init"
              key: Identifier[216,225] name="__proto__"
              value: Literal[226,227] value=1 raw="1"
            properties[1]: Property[228,231] kind="init"
              key: Identifier[228,229] name="a"
              value: Literal[230,231] value=2 raw="2"
      declarations[7]: VariableDeclarator[234,246]
        id: Identifier[234,235] name="h"
        init: CallExpression[236,246]
          callee: MemberExpression[236,244]
            object: ArrayExpression[236,239]
              elements: Identifier[237,238] name="x"
            property: Identifier[240,244] name="join"
      declarations[8]: VariableDeclarator[247,269]
        id: Identifier[247,248] name="i"
        init: CallExpression[249,269]
          callee: MemberExpression[249,260]
            object: Identifier[249,255] name="Object"
            property: Identifier[256,260] name="keys"
          arguments: ObjectExpression[261,268]
            properties: Property[262,267] kind="init"
              key: Identifier[262,263] name="a"
              value: CallExpression[264,267]
                callee: Identifier[264,265] name="f"
      declarations[9]: VariableDeclarator[270,295]
        id: Identifier[270,271] name="j"
        init: CallExpression[272,295]
          callee: MemberExpression[272,287]
            object: ArrayExpression[272,282]
              elements[0]: Literal[273,276] value=1.5 raw="1.5"
              elements[1]: Literal[277,281] value=true raw="true"
            property: Identifier[283,287] name="join"
          arguments: UnaryExpression[288,294] prefix operator="void"
            argument: Literal[293,294] value=0 raw="0"
      declarations[10]: VariableDeclarator[296,344]
        id: Identifier[296,297] name="k"
        init: CallExpression[298,344]
          callee: MemberExpression[298,309]
            object: Identifier[298,304] name="Object"
            property: Identifier[305,309] name="keys"
          arguments: ObjectExpression[310,343]
            properties[0]: Property[311,320] kind="get"
              key: Identifier[315,316] name="a"
              value: FunctionExpression[316,320]
                body: BlockStatement[318,320]
            properties[1]: Property[321,326] method kind="init"
              key: Identifier[321,322] name="b"
              value: FunctionExpression[322,326]
                body: BlockStatement[324,326]
            properties[2]: Property[327,342] computed kind="init"
              key: Literal[328,339] value="__proto__" raw="\"__proto__\""
              value: Literal[341,342] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const a = ["a", "b"].join(),
b = Object.keys("ab").join("-"),
c = Object.keys({ x: 1, y: 2, 1: 3, 0: 4, x: 5 }),
d = Object.keys([1, , 2]).join(),
e = [1, null, , void 0, "x"].join(""),
f = Object.keys({ [NaN]: 5, [null]: 6 }).join(),
g = Object.keys({ __proto__: 1, a: 2 }),
h = [x].join(),
i = Object.keys({ a: f() }),
j = [1.5, true].join(void 0),
k = Object.keys({ get a() {}, b() {}, ["__proto__"]: 1 });
```

## prints {"mode":"minify"}: code

```
export const a=["a","b"].join(),b=Object.keys("ab").join("-"),c=Object.keys({x:1,y:2,1:3,0:4,x:5}),d=Object.keys([1,,2]).join(),e=[1,null,,void 0,"x"].join(""),f=Object.keys({[NaN]:5,[null]:6}).join(),g=Object.keys({__proto__:1,a:2}),h=[x].join(),i=Object.keys({a:f()}),j=[1.5,true].join(void 0),k=Object.keys({get a(){},b(){},["__proto__"]:1});
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export const a="a,b",b="0-1",c=["0","1","x","y"],d="0,2",e="1x",f="NaN,null",g=["a"],h=[x].join(),i=Object.keys({a:f()}),j="1.5,true",k=["a","b","__proto__"];
```

## prints {"mode":"copy"}: code

```
export const a=["a","b"].join(),b=Object.keys("ab").join("-"),c=Object.keys({x:1,y:2,1:3,0:4,x:5}),d=Object.keys([1,,2]).join(),e=[1,null,,void 0,"x"].join(""),f=Object.keys({[NaN]:5,[null]:6}).join(),g=Object.keys({__proto__:1,a:2}),h=[x].join(),i=Object.keys({a:f()}),j=[1.5,true].join(void 0),k=Object.keys({get a(){},b(){},["__proto__"]:1})
```
