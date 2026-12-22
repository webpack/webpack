## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] function[15,23] ([23,24] )[24,25] {[25,26] name[27,30] name[31,35] =[35,36] [[36,37] ][37,38] ,[38,39] name[39,43] =[43,44] [[44,45] ][45,46] ;[46,47] const[47,52] name[53,54] =[54,55] name[55,56] =>[56,58] {[58,59] name[59,60] &&[60,62] name[62,66] .[66,67] name[67,71] ([71,72] string[72,77|73,76]="bad" )[77,78] ;[78,79] name[79,83] .[83,84] name[84,88] ([88,89] ([89,90] )[90,91] =>[91,93] name[93,97] .[97,98] name[98,102] ([102,103] name[103,104] )[104,105] )[105,106] ;[106,107] return[107,113] name[114,118] .[118,119] name[119,125] }[125,126] ;[126,127] name[127,130] name[131,132] =[132,133] name[133,134] ([134,135] false[135,140] ,[140,141] ([141,142] name[142,146] .[146,147] name[147,151] ([151,152] string[152,158|153,157]="arg1" )[158,159] ,[159,160] num[160,161] )[161,162] )[162,163] ,[163,164] name[164,165] =[165,166] name[166,167] ([167,168] false[168,173] ,[173,174] ([174,175] name[175,179] .[179,180] name[180,184] ([184,185] string[185,191|186,190]="arg2" )[191,192] ,[192,193] num[193,194] )[194,195] )[195,196] ;[196,197] name[197,201] .[201,202] name[202,209] ([209,210] name[210,212] =>[212,214] name[214,216] ([216,217] )[217,218] )[218,219] ;[219,220] name[220,230] .[230,231] name[231,237] =[237,238] [[238,239] name[239,240] ,[240,241] name[241,242] ,[242,243] name[243,247] ][247,248] ;[248,249] name[250,257] .[257,258] name[258,261] ([261,262] name[262,266] .[266,267] name[267,276] ([276,277] name[277,287] .[287,288] name[288,294] ,[294,295] ([296,297] name[297,300] ,[300,301] name[302,307] )[307,308] =>[309,311] typeof[312,318] name[319,324] ==/!=/===/!==[325,328] string[329,337|330,336]="number" ?[338,339] name[340,346] .[346,347] name[347,349] ([349,350] name[350,355] ,[355,356] +/-[357,358] num[358,359] )[359,360] ?[361,362] string[363,367|364,366]="-0" :[368,369] name[370,376] ([376,377] name[377,382] )[382,383] :[384,385] name[386,391] )[391,392] )[392,393] ;[393,394] }[396,397] )[397,398] ([398,399] )[399,400] ;[400,401] end=402
```

## parses: tree

```
Program[0,402] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,401]
    expression: CallExpression[14,400]
      callee: FunctionExpression[15,397]
        body: BlockStatement[25,397]
          body[0]: VariableDeclaration[27,47] kind="let"
            declarations[0]: VariableDeclarator[31,38]
              id: Identifier[31,35] name="jobs"
              init: ArrayExpression[36,38]
            declarations[1]: VariableDeclarator[39,46]
              id: Identifier[39,43] name="seen"
              init: ArrayExpression[44,46]
          body[1]: VariableDeclaration[47,127] kind="const"
            declarations: VariableDeclarator[53,126]
              id: Identifier[53,54] name="f"
              init: ArrowFunctionExpression[55,126]
                params: Identifier[55,56] name="m"
                body: BlockStatement[58,126]
                  body[0]: ExpressionStatement[59,79]
                    expression: LogicalExpression[59,78] operator="&&"
                      left: Identifier[59,60] name="m"
                      right: CallExpression[62,78]
                        callee: MemberExpression[62,71]
                          object: Identifier[62,66] name="seen"
                          property: Identifier[67,71] name="push"
                        arguments: Literal[72,77] value="bad" raw="\"bad\""
                  body[1]: ExpressionStatement[79,107]
                    expression: CallExpression[79,106]
                      callee: MemberExpression[79,88]
                        object: Identifier[79,83] name="jobs"
                        property: Identifier[84,88] name="push"
                      arguments: ArrowFunctionExpression[89,105] expression
                        body: CallExpression[93,105]
                          callee: MemberExpression[93,102]
                            object: Identifier[93,97] name="seen"
                            property: Identifier[98,102] name="push"
                          arguments: Identifier[103,104] name="m"
                  body[2]: ReturnStatement[107,125]
                    argument: MemberExpression[114,125]
                      object: Identifier[114,118] name="seen"
                      property: Identifier[119,125] name="length"
          body[2]: VariableDeclaration[127,197] kind="let"
            declarations[0]: VariableDeclarator[131,163]
              id: Identifier[131,132] name="a"
              init: CallExpression[133,163]
                callee: Identifier[133,134] name="f"
                arguments[0]: Literal[135,140] value=false raw="false"
                arguments[1]: SequenceExpression[142,161]
                  expressions[0]: CallExpression[142,159]
                    callee: MemberExpression[142,151]
                      object: Identifier[142,146] name="seen"
                      property: Identifier[147,151] name="push"
                    arguments: Literal[152,158] value="arg1" raw="\"arg1\""
                  expressions[1]: Literal[160,161] value=9 raw="9"
            declarations[1]: VariableDeclarator[164,196]
              id: Identifier[164,165] name="b"
              init: CallExpression[166,196]
                callee: Identifier[166,167] name="f"
                arguments[0]: Literal[168,173] value=false raw="false"
                arguments[1]: SequenceExpression[175,194]
                  expressions[0]: CallExpression[175,192]
                    callee: MemberExpression[175,184]
                      object: Identifier[175,179] name="seen"
                      property: Identifier[180,184] name="push"
                    arguments: Literal[185,191] value="arg2" raw="\"arg2\""
                  expressions[1]: Literal[193,194] value=8 raw="8"
          body[3]: ExpressionStatement[197,220]
            expression: CallExpression[197,219]
              callee: MemberExpression[197,209]
                object: Identifier[197,201] name="jobs"
                property: Identifier[202,209] name="forEach"
              arguments: ArrowFunctionExpression[210,218] expression
                params: Identifier[210,212] name="fn"
                body: CallExpression[214,218]
                  callee: Identifier[214,216] name="fn"
          body[4]: ExpressionStatement[220,249]
            expression: AssignmentExpression[220,248] operator="="
              left: MemberExpression[220,237]
                object: Identifier[220,230] name="globalThis"
                property: Identifier[231,237] name="result"
              right: ArrayExpression[238,248]
                elements[0]: Identifier[239,240] name="a"
                elements[1]: Identifier[241,242] name="b"
                elements[2]: Identifier[243,247] name="seen"
          body[5]: ExpressionStatement[250,394]
            expression: CallExpression[250,393]
              callee: MemberExpression[250,261]
                object: Identifier[250,257] name="console"
                property: Identifier[258,261] name="log"
              arguments: CallExpression[262,392]
                callee: MemberExpression[262,276]
                  object: Identifier[262,266] name="JSON"
                  property: Identifier[267,276] name="stringify"
                arguments[0]: MemberExpression[277,294]
                  object: Identifier[277,287] name="globalThis"
                  property: Identifier[288,294] name="result"
                arguments[1]: ArrowFunctionExpression[296,391] expression
                  params[0]: Identifier[297,300] name="key"
                  params[1]: Identifier[302,307] name="value"
                  body: ConditionalExpression[312,391]
                    test: BinaryExpression[312,337] operator="==="
                      left: UnaryExpression[312,324] prefix operator="typeof"
                        argument: Identifier[319,324] name="value"
                      right: Literal[329,337] value="number" raw="\"number\""
                    consequent: ConditionalExpression[340,383]
                      test: CallExpression[340,360]
                        callee: MemberExpression[340,349]
                          object: Identifier[340,346] name="Object"
                          property: Identifier[347,349] name="is"
                        arguments[0]: Identifier[350,355] name="value"
                        arguments[1]: UnaryExpression[357,359] prefix operator="-"
                          argument: Literal[358,359] value=0 raw="0"
                      consequent: Literal[363,367] value="-0" raw="\"-0\""
                      alternate: CallExpression[370,383]
                        callee: Identifier[370,376] name="String"
                        arguments: Identifier[377,382] name="value"
                    alternate: Identifier[386,391] name="value"
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  function () {
    let jobs = [], seen = [];
    const f = (m) => {
      m && seen.push("bad");
      jobs.push(() => seen.push(m));
      return seen.length;
    };
    let a = f(false, (seen.push("arg1"), 9)),
    b = f(false, (seen.push("arg2"), 8));
    jobs.forEach((fn) => fn());
    globalThis.result = [a, b, seen];
    console.log(
      JSON.stringify(
        globalThis.result,
        (key, value) => typeof value === "number" ? Object.is(
          value,
          -0
        ) ? "-0" : String(value) : value
      )
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
"use strict";(function(){let jobs=[],seen=[];const f=m=>{m&&seen.push("bad");jobs.push(()=>seen.push(m));return seen.length};let a=f(false,(seen.push("arg1"),9)),b=f(false,(seen.push("arg2"),8));jobs.forEach(fn=>fn());globalThis.result=[a,b,seen];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value))})();
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
"use strict";{let jobs=[],seen=[],f=m=>(jobs.push(()=>seen.push(!1)),seen.length),a=f(!1,(seen.push("arg1"),9)),b=f(!1,(seen.push("arg2"),8));jobs.forEach(fn=>fn()),globalThis.result=[a,b,seen],console.log(JSON.stringify(globalThis.result,(key,value)=>"number"==typeof value?Object.is(value,-0)?"-0":String(value):value))}
```

## prints {"mode":"copy"}: code

```
"use strict";
(function(){
let jobs=[],seen=[];const f=m=>{m&&seen.push("bad");jobs.push(()=>seen.push(m));return seen.length};let a=f(false,(seen.push("arg1"),9)),b=f(false,(seen.push("arg2"),8));jobs.forEach(fn=>fn());globalThis.result=[a,b,seen];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

})();

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
"use strict";{let jobs=[],seen=[],f=m=>(jobs.push(()=>seen.push(!1)),seen.length),a=f(!1,(seen.push("arg1"),9)),b=f(!1,(seen.push("arg2"),8));jobs.forEach(fn=>fn()),globalThis.result=[a,b,seen],console.log(JSON.stringify(globalThis.result,(key,value)=>"number"==typeof value?Object.is(value,-0)?"-0":String(value):value))}
```
