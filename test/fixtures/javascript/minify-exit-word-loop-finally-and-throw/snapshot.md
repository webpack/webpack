## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] try[20,23] {[23,24] do[24,26] {[26,27] try[27,30] {[30,31] name[31,37] .[37,38] name[38,42] ([42,43] string[43,49|44,48]="body" )[49,50] ;[50,51] continue[51,59] }[59,60] finally[60,67] {[67,68] name[68,74] .[74,75] name[75,79] ([79,80] string[80,89|81,88]="finally" )[89,90] ;[90,91] throw[91,96] name[97,102] ([102,103] string[103,109|104,108]="boom" )[109,110] }[110,111] }[111,112] while[112,117] ([117,118] false[118,123] )[123,124] }[124,125] catch[125,130] ([130,131] name[131,132] )[132,133] {[133,134] name[134,140] .[140,141] name[141,145] ([145,146] name[146,147] .[147,148] name[148,155] )[155,156] }[156,157] name[157,164] .[164,165] name[165,168] ([168,169] name[169,175] .[175,176] name[176,180] ([180,181] string[181,184|182,183]="|" )[184,185] )[185,186] ;[186,187] }[187,188] )[188,189] ([189,190] )[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body: ExpressionStatement[0,191]
    expression: CallExpression[0,191]
      callee: ArrowFunctionExpression[1,188]
        body: BlockStatement[5,188]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: TryStatement[20,157]
            block: BlockStatement[23,125]
              body: DoWhileStatement[24,124]
                body: BlockStatement[26,112]
                  body: TryStatement[27,111]
                    block: BlockStatement[30,60]
                      body[0]: ExpressionStatement[31,51]
                        expression: CallExpression[31,50]
                          callee: MemberExpression[31,42]
                            object: Identifier[31,37] name="events"
                            property: Identifier[38,42] name="push"
                          arguments: Literal[43,49] value="body" raw="'body'"
                      body[1]: ContinueStatement[51,59]
                    finalizer: BlockStatement[67,111]
                      body[0]: ExpressionStatement[68,91]
                        expression: CallExpression[68,90]
                          callee: MemberExpression[68,79]
                            object: Identifier[68,74] name="events"
                            property: Identifier[75,79] name="push"
                          arguments: Literal[80,89] value="finally" raw="'finally'"
                      body[1]: ThrowStatement[91,110]
                        argument: CallExpression[97,110]
                          callee: Identifier[97,102] name="Error"
                          arguments: Literal[103,109] value="boom" raw="'boom'"
                test: Literal[118,123] value=false raw="false"
            handler: CatchClause[125,157]
              param: Identifier[131,132] name="e"
              body: BlockStatement[133,157]
                body: ExpressionStatement[134,156]
                  expression: CallExpression[134,156]
                    callee: MemberExpression[134,145]
                      object: Identifier[134,140] name="events"
                      property: Identifier[141,145] name="push"
                    arguments: MemberExpression[146,155]
                      object: Identifier[146,147] name="e"
                      property: Identifier[148,155] name="message"
          body[2]: ExpressionStatement[157,187]
            expression: CallExpression[157,186]
              callee: MemberExpression[157,168]
                object: Identifier[157,164] name="console"
                property: Identifier[165,168] name="log"
              arguments: CallExpression[169,185]
                callee: MemberExpression[169,180]
                  object: Identifier[169,175] name="events"
                  property: Identifier[176,180] name="join"
                arguments: Literal[181,184] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    try {
      do {
        try {
          events.push("body");
          continue;
        } finally {
          events.push("finally");
          throw Error("boom");
        }
      } while (false);
    } catch (e) {
      events.push(e.message);
    }
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];try{do{try{events.push("body");continue}finally{events.push("finally");throw Error("boom")}}while(false)}catch(e){events.push(e.message)}console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];try{try{events.push(`body`)}finally{events.push(`finally`);throw Error(`boom`)}}catch(e){events.push(e.message)}console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];try{do{try{events.push('body');continue}finally{events.push('finally');throw Error('boom')}}while(false)}catch(e){events.push(e.message)}console.log(events.join('|'));})()

```
