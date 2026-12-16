## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] for[20,23] ([23,24] name[24,27] name[28,32] name[33,35] [[35,36] true[36,40] ,[40,41] false[41,46] ][46,47] )[47,48] {[48,49] do[49,51] {[51,52] name[52,58] .[58,59] name[59,63] ([63,64] string[64,70|65,69]="head" )[70,71] ;[71,72] if[72,74] ([74,75] name[75,79] )[79,80] break[80,85] ;[85,86] name[86,92] .[92,93] name[93,97] ([97,98] string[98,104|99,103]="tail" )[104,105] }[105,106] while[106,111] ([111,112] false[112,117] )[117,118] }[118,119] name[119,126] .[126,127] name[127,130] ([130,131] name[131,137] .[137,138] name[138,142] ([142,143] string[143,146|144,145]="|" )[146,147] )[147,148] ;[148,149] }[149,150] )[150,151] ([151,152] )[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: ExpressionStatement[0,153]
    expression: CallExpression[0,153]
      callee: ArrowFunctionExpression[1,150]
        body: BlockStatement[5,150]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: ForOfStatement[20,119]
            left: VariableDeclaration[24,32] kind="let"
              declarations: VariableDeclarator[28,32]
                id: Identifier[28,32] name="flag"
            right: ArrayExpression[35,47]
              elements[0]: Literal[36,40] value=true raw="true"
              elements[1]: Literal[41,46] value=false raw="false"
            body: BlockStatement[48,119]
              body: DoWhileStatement[49,118]
                body: BlockStatement[51,106]
                  body[0]: ExpressionStatement[52,72]
                    expression: CallExpression[52,71]
                      callee: MemberExpression[52,63]
                        object: Identifier[52,58] name="events"
                        property: Identifier[59,63] name="push"
                      arguments: Literal[64,70] value="head" raw="'head'"
                  body[1]: IfStatement[72,86]
                    test: Identifier[75,79] name="flag"
                    consequent: BreakStatement[80,86]
                  body[2]: ExpressionStatement[86,105]
                    expression: CallExpression[86,105]
                      callee: MemberExpression[86,97]
                        object: Identifier[86,92] name="events"
                        property: Identifier[93,97] name="push"
                      arguments: Literal[98,104] value="tail" raw="'tail'"
                test: Literal[112,117] value=false raw="false"
          body[2]: ExpressionStatement[119,149]
            expression: CallExpression[119,148]
              callee: MemberExpression[119,130]
                object: Identifier[119,126] name="console"
                property: Identifier[127,130] name="log"
              arguments: CallExpression[131,147]
                callee: MemberExpression[131,142]
                  object: Identifier[131,137] name="events"
                  property: Identifier[138,142] name="join"
                arguments: Literal[143,146] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    for (let flag of [true, false]) {
      do {
        events.push("head");
        if (flag) break;
        events.push("tail");
      } while (false);
    }
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];for(let flag of[true,false]){do{events.push("head");if(flag)break;events.push("tail")}while(false)}console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];for(let flag of[!0,!1]){events.push(`head`),flag||events.push(`tail`)}console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];for(let flag of[true,false]){do{events.push('head');if(flag)break;events.push('tail')}while(false)}console.log(events.join('|'));})()

```
