## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] name[20,23] name[24,30] =[30,31] {[31,32] name[32,35] name[36,40] ([40,41] )[41,42] {[42,43] name[43,49] .[49,50] name[50,54] ([54,55] string[55,60|56,59]="get" )[60,61] ;[61,62] return[62,68] function[69,77] ([77,78] name[78,83] )[83,84] {[84,85] name[85,91] .[91,92] name[92,96] ([96,97] this[97,101] ==/!=/===/!==[101,104] name[104,110] ,[110,111] name[111,116] )[116,117] ;[117,118] throw[118,123] string[124,130|125,129]="boom" }[130,131] }[131,132] }[132,133] ;[133,134] try[134,137] {[137,138] do[138,140] {[140,141] name[141,147] .[147,148] name[148,152] ([152,153] string[153,163|154,162]="continue" )[163,164] ;[164,165] continue[165,173] }[173,174] while[174,179] ([179,180] false[180,185] )[185,186] }[186,187] catch[187,192] ([192,193] name[193,194] )[194,195] {[195,196] name[196,202] .[202,203] name[203,207] ([207,208] name[208,209] )[209,210] }[210,211] name[211,218] .[218,219] name[219,222] ([222,223] name[223,229] .[229,230] name[230,234] ([234,235] string[235,238|236,237]="|" )[238,239] )[239,240] ;[240,241] }[241,242] )[242,243] ([243,244] )[244,245] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body: ExpressionStatement[0,245]
    expression: CallExpression[0,245]
      callee: ArrowFunctionExpression[1,242]
        body: BlockStatement[5,242]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: VariableDeclaration[20,134] kind="let"
            declarations: VariableDeclarator[24,133]
              id: Identifier[24,30] name="target"
              init: ObjectExpression[31,133]
                properties: Property[32,132] kind="get"
                  key: Identifier[36,40] name="push"
                  value: FunctionExpression[40,132]
                    body: BlockStatement[42,132]
                      body[0]: ExpressionStatement[43,62]
                        expression: CallExpression[43,61]
                          callee: MemberExpression[43,54]
                            object: Identifier[43,49] name="events"
                            property: Identifier[50,54] name="push"
                          arguments: Literal[55,60] value="get" raw="\"get\""
                      body[1]: ReturnStatement[62,131]
                        argument: FunctionExpression[69,131]
                          params: Identifier[78,83] name="value"
                          body: BlockStatement[84,131]
                            body[0]: ExpressionStatement[85,118]
                              expression: CallExpression[85,117]
                                callee: MemberExpression[85,96]
                                  object: Identifier[85,91] name="events"
                                  property: Identifier[92,96] name="push"
                                arguments[0]: BinaryExpression[97,110] operator="==="
                                  left: ThisExpression[97,101]
                                  right: Identifier[104,110] name="target"
                                arguments[1]: Identifier[111,116] name="value"
                            body[1]: ThrowStatement[118,130]
                              argument: Literal[124,130] value="boom" raw="\"boom\""
          body[2]: TryStatement[134,211]
            block: BlockStatement[137,187]
              body: DoWhileStatement[138,186]
                body: BlockStatement[140,174]
                  body[0]: ExpressionStatement[141,165]
                    expression: CallExpression[141,164]
                      callee: MemberExpression[141,152]
                        object: Identifier[141,147] name="target"
                        property: Identifier[148,152] name="push"
                      arguments: Literal[153,163] value="continue" raw="\"continue\""
                  body[1]: ContinueStatement[165,173]
                test: Literal[180,185] value=false raw="false"
            handler: CatchClause[187,211]
              param: Identifier[193,194] name="e"
              body: BlockStatement[195,211]
                body: ExpressionStatement[196,210]
                  expression: CallExpression[196,210]
                    callee: MemberExpression[196,207]
                      object: Identifier[196,202] name="events"
                      property: Identifier[203,207] name="push"
                    arguments: Identifier[208,209] name="e"
          body[3]: ExpressionStatement[211,241]
            expression: CallExpression[211,240]
              callee: MemberExpression[211,222]
                object: Identifier[211,218] name="console"
                property: Identifier[219,222] name="log"
              arguments: CallExpression[223,239]
                callee: MemberExpression[223,234]
                  object: Identifier[223,229] name="events"
                  property: Identifier[230,234] name="join"
                arguments: Literal[235,238] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    let target =
      {
        get push() {
          events.push("get");
          return function(value) {
            events.push(this === target, value);
            throw "boom";
          };
        }
      };
    try {
      do {
        target.push("continue");
        continue;
      } while (false);
    } catch (e) {
      events.push(e);
    }
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];let target={get push(){events.push("get");return function(value){events.push(this===target,value);throw"boom"}}};try{do{target.push("continue");continue}while(false)}catch(e){events.push(e)}console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[],target={get push(){return events.push(`get`),function(value){events.push(this===target,value);throw`boom`}}};try{target.push(`continue`)}catch(e){events.push(e)}console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];let target={get push(){events.push("get");return function(value){events.push(this===target,value);throw "boom"}}};try{do{target.push("continue");continue}while(false)}catch(e){events.push(e)}console.log(events.join("|"));})()

```
