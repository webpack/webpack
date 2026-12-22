## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,19] ,[19,20] name[21,28] :[28,29] name[30,37] ,[37,38] name[39,45] =[46,47] num[48,49] ,[49,50] ...[51,54] name[54,58] }[59,60] )[60,61] {[62,63] return[64,70] [[71,72] name[72,78] ,[78,79] name[80,87] ,[87,88] name[89,95] ,[95,96] name[97,101] .[101,102] name[102,109] ][109,110] ;[110,111] }[112,113] const[114,119] {[120,121] name[122,128] ,[128,129] name[130,137] }[138,139] =[140,141] {[142,143] name[144,150] :[150,151] num[152,153] ,[153,154] name[155,162] :[162,163] num[164,165] }[166,167] ;[167,168] name[169,172] name[173,174] ,[174,175] name[176,177] ;[177,178] ([179,180] {[180,181] name[182,184] :[184,185] name[186,187] ,[187,188] name[189,191] :[191,192] name[193,194] =[195,196] num[197,198] }[199,200] =[201,202] {[203,204] name[205,207] :[207,208] num[209,210] }[211,212] )[212,213] ;[213,214] name[215,222] .[222,223] name[223,226] ([226,227] name[227,228] ([228,229] {[229,230] name[231,237] :[237,238] num[239,240] ,[240,241] name[242,249] :[249,250] num[251,252] ,[252,253] name[254,261] :[261,262] num[263,264] }[265,266] )[266,267] .[267,268] name[268,272] ([272,273] )[273,274] ,[274,275] name[276,282] ,[282,283] name[284,291] ,[291,292] name[293,294] ,[294,295] name[296,297] )[297,298] ;[298,299] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: FunctionDeclaration[0,113]
    id: Identifier[9,10] name="f"
    params: ObjectPattern[11,60]
      properties[0]: Property[13,19] shorthand kind="init"
        key: Identifier[13,19] name="zFirst"
        value: Identifier[13,19] name="zFirst"
      properties[1]: Property[21,37] kind="init"
        key: Identifier[21,28] name="zSecond"
        value: Identifier[30,37] name="renamed"
      properties[2]: Property[39,49] shorthand kind="init"
        key: Identifier[39,45] name="zThird"
        value: AssignmentPattern[39,49]
          left: Identifier[39,45] name="zThird"
          right: Literal[48,49] value=3 raw="3"
      properties[3]: RestElement[51,58]
        argument: Identifier[54,58] name="rest"
    body: BlockStatement[62,113]
      body: ReturnStatement[64,111]
        argument: ArrayExpression[71,110]
          elements[0]: Identifier[72,78] name="zFirst"
          elements[1]: Identifier[80,87] name="renamed"
          elements[2]: Identifier[89,95] name="zThird"
          elements[3]: MemberExpression[97,109]
            object: Identifier[97,101] name="rest"
            property: Identifier[102,109] name="zFourth"
  body[1]: VariableDeclaration[114,168] kind="const"
    declarations: VariableDeclarator[120,167]
      id: ObjectPattern[120,139]
        properties[0]: Property[122,128] shorthand kind="init"
          key: Identifier[122,128] name="zFirst"
          value: Identifier[122,128] name="zFirst"
        properties[1]: Property[130,137] shorthand kind="init"
          key: Identifier[130,137] name="zSecond"
          value: Identifier[130,137] name="zSecond"
      init: ObjectExpression[142,167]
        properties[0]: Property[144,153] kind="init"
          key: Identifier[144,150] name="zFirst"
          value: Literal[152,153] value=1 raw="1"
        properties[1]: Property[155,165] kind="init"
          key: Identifier[155,162] name="zSecond"
          value: Literal[164,165] value=2 raw="2"
  body[2]: VariableDeclaration[169,178] kind="let"
    declarations[0]: VariableDeclarator[173,174]
      id: Identifier[173,174] name="a"
    declarations[1]: VariableDeclarator[176,177]
      id: Identifier[176,177] name="b"
  body[3]: ExpressionStatement[179,214]
    expression: AssignmentExpression[180,212] operator="="
      left: ObjectPattern[180,200]
        properties[0]: Property[182,187] kind="init"
          key: Identifier[182,184] name="zA"
          value: Identifier[186,187] name="a"
        properties[1]: Property[189,198] kind="init"
          key: Identifier[189,191] name="zB"
          value: AssignmentPattern[193,198]
            left: Identifier[193,194] name="b"
            right: Literal[197,198] value=5 raw="5"
      right: ObjectExpression[203,212]
        properties: Property[205,210] kind="init"
          key: Identifier[205,207] name="zA"
          value: Literal[209,210] value=7 raw="7"
  body[4]: ExpressionStatement[215,299]
    expression: CallExpression[215,298]
      callee: MemberExpression[215,226]
        object: Identifier[215,222] name="console"
        property: Identifier[223,226] name="log"
      arguments[0]: CallExpression[227,274]
        callee: MemberExpression[227,272]
          object: CallExpression[227,267]
            callee: Identifier[227,228] name="f"
            arguments: ObjectExpression[229,266]
              properties[0]: Property[231,240] kind="init"
                key: Identifier[231,237] name="zFirst"
                value: Literal[239,240] value=1 raw="1"
              properties[1]: Property[242,252] kind="init"
                key: Identifier[242,249] name="zSecond"
                value: Literal[251,252] value=2 raw="2"
              properties[2]: Property[254,264] kind="init"
                key: Identifier[254,261] name="zFourth"
                value: Literal[263,264] value=4 raw="4"
          property: Identifier[268,272] name="join"
      arguments[1]: Identifier[276,282] name="zFirst"
      arguments[2]: Identifier[284,291] name="zSecond"
      arguments[3]: Identifier[293,294] name="a"
      arguments[4]: Identifier[296,297] name="b"
```

## prints {"mode":"beautify"}: code

```
function f({ zFirst, zSecond: renamed, zThird = 3, ...rest }) {
  return [zFirst, renamed, zThird, rest.zFourth];
}
const { zFirst, zSecond } = { zFirst: 1, zSecond: 2 };
let a, b;
({ zA: a, zB: b = 5 } = { zA: 7 });
console.log(
  f({ zFirst: 1, zSecond: 2, zFourth: 4 }).join(),
  zFirst,
  zSecond,
  a,
  b
);
```

## prints {"mode":"minify"}: code

```
function f({zFirst,zSecond:renamed,zThird=3,...rest}){return[zFirst,renamed,zThird,rest.zFourth]}const{zFirst,zSecond}={zFirst:1,zSecond:2};let a,b;({zA:a,zB:b=5}={zA:7});console.log(f({zFirst:1,zSecond:2,zFourth:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
function f({zFirst:z,zSecond:r,zThird:e=3,...t}){return[z,r,e,t.zFourth]}const{zFirst,zSecond}={zFirst:1,zSecond:2};let a,b;({zA:a,zB:b=5}={zA:7}),console.log(f({zFirst:1,zSecond:2,zFourth:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
function f({_$zFirst$_:z,_$zSecond$_:r,_$zThird$_:e=3,...t}){return[z,r,e,t._$zFourth$_]}const{_$zFirst$_:zFirst,_$zSecond$_:zSecond}={_$zFirst$_:1,_$zSecond$_:2};let a,b;({_$zA$_:a,_$zB$_:b=5}={_$zA$_:7}),console.log(f({_$zFirst$_:1,_$zSecond$_:2,_$zFourth$_:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
function f({_$zFirst$S_:z,_$zSecond$S_:r,_$zThird$S_:e=3,...t}){return[z,r,e,t._$zFourth$S_]}const{_$zFirst$S_:zFirst,_$zSecond$S_:zSecond}={_$zFirst$S_:1,_$zSecond$S_:2};let a,b;({_$zA$S_:a,_$zB$S_:b=5}={_$zA$S_:7}),console.log(f({_$zFirst$S_:1,_$zSecond$S_:2,_$zFourth$S_:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
function f({zFirst:z,zSecond:r,zThird:e=3,...t}){return[z,r,e,t.zFourth]}const{zFirst,zSecond}={zFirst:1,zSecond:2};let a,b;({zA:a,zB:b=5}={zA:7}),console.log(f({zFirst:1,zSecond:2,zFourth:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"copy"}: code

```
function f({ zFirst, zSecond: renamed, zThird = 3, ...rest }) { return [zFirst, renamed, zThird, rest.zFourth]; } const { zFirst, zSecond } = { zFirst: 1, zSecond: 2 }; let a, b; ({ zA: a, zB: b = 5 } = { zA: 7 }); console.log(f({ zFirst: 1, zSecond: 2, zFourth: 4 }).join(), zFirst, zSecond, a, b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
function f({o:z,i:r,F:e=3,...t}){return[z,r,e,t.S]}const{o:zFirst,i:zSecond}={o:1,i:2};let a,b;({u:a,m:b=5}={u:7}),console.log(f({o:1,i:2,S:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
function f({zFirst:z,zSecond:r,zThird:e=3,...t}){return[z,r,e,t.zFourth]}const{zFirst,zSecond}={zFirst:1,zSecond:2};let a,b;({zA:a,zB:b=5}={zA:7}),console.log(f({zFirst:1,zSecond:2,zFourth:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
function f({_$zFirst$_:z,_$zSecond$_:r,_$zThird$_:e=3,...t}){return[z,r,e,t._$zFourth$_]}const{_$zFirst$_:zFirst,_$zSecond$_:zSecond}={_$zFirst$_:1,_$zSecond$_:2};let a,b;({_$zA$_:a,_$zB$_:b=5}={_$zA$_:7}),console.log(f({_$zFirst$_:1,_$zSecond$_:2,_$zFourth$_:4}).join(),zFirst,zSecond,a,b);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
function f({_$zFirst$S_:z,_$zSecond$S_:r,_$zThird$S_:e=3,...t}){return[z,r,e,t._$zFourth$S_]}const{_$zFirst$S_:zFirst,_$zSecond$S_:zSecond}={_$zFirst$S_:1,_$zSecond$S_:2};let a,b;({_$zA$S_:a,_$zB$S_:b=5}={_$zA$S_:7}),console.log(f({_$zFirst$S_:1,_$zSecond$S_:2,_$zFourth$S_:4}).join(),zFirst,zSecond,a,b);
```
