## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] name[20,25] :[25,26] for[26,29] ([29,30] name[30,33] name[34,35] =[35,36] num[36,37] ;[37,38] name[38,39] </>/<=/>=[39,40] num[40,41] ;[41,42] name[42,43] ++/--[43,45] )[45,46] {[46,47] do[47,49] {[49,50] name[50,56] .[56,57] name[57,61] ([61,62] string[62,68|63,67]="body" +/-[68,69] name[69,70] )[70,71] ;[71,72] if[72,74] ([74,75] name[75,76] ==/!=/===/!==[76,79] num[79,80] )[80,81] continue[81,89] name[90,95] ;[95,96] break[96,101] name[102,107] }[107,108] while[108,113] ([113,114] false[114,119] )[119,120] ;[120,121] name[121,127] .[127,128] name[128,132] ([132,133] string[133,138|134,137]="bad" )[138,139] }[139,140] name[140,147] .[147,148] name[148,151] ([151,152] name[152,158] .[158,159] name[159,163] ([163,164] string[164,167|165,166]="|" )[167,168] )[168,169] ;[169,170] }[170,171] )[171,172] ([172,173] )[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body: ExpressionStatement[0,174]
    expression: CallExpression[0,174]
      callee: ArrowFunctionExpression[1,171]
        body: BlockStatement[5,171]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: LabeledStatement[20,140]
            label: Identifier[20,25] name="outer"
            body: ForStatement[26,140]
              init: VariableDeclaration[30,37] kind="let"
                declarations: VariableDeclarator[34,37]
                  id: Identifier[34,35] name="i"
                  init: Literal[36,37] value=0 raw="0"
              test: BinaryExpression[38,41] operator="<"
                left: Identifier[38,39] name="i"
                right: Literal[40,41] value=3 raw="3"
              update: UpdateExpression[42,45] operator="++"
                argument: Identifier[42,43] name="i"
              body: BlockStatement[46,140]
                body[0]: DoWhileStatement[47,121]
                  body: BlockStatement[49,108]
                    body[0]: ExpressionStatement[50,72]
                      expression: CallExpression[50,71]
                        callee: MemberExpression[50,61]
                          object: Identifier[50,56] name="events"
                          property: Identifier[57,61] name="push"
                        arguments: BinaryExpression[62,70] operator="+"
                          left: Literal[62,68] value="body" raw="'body'"
                          right: Identifier[69,70] name="i"
                    body[1]: IfStatement[72,96]
                      test: BinaryExpression[75,80] operator="==="
                        left: Identifier[75,76] name="i"
                        right: Literal[79,80] value=0 raw="0"
                      consequent: ContinueStatement[81,96]
                        label: Identifier[90,95] name="outer"
                    body[2]: BreakStatement[96,107]
                      label: Identifier[102,107] name="outer"
                  test: Literal[114,119] value=false raw="false"
                body[1]: ExpressionStatement[121,139]
                  expression: CallExpression[121,139]
                    callee: MemberExpression[121,132]
                      object: Identifier[121,127] name="events"
                      property: Identifier[128,132] name="push"
                    arguments: Literal[133,138] value="bad" raw="'bad'"
          body[2]: ExpressionStatement[140,170]
            expression: CallExpression[140,169]
              callee: MemberExpression[140,151]
                object: Identifier[140,147] name="console"
                property: Identifier[148,151] name="log"
              arguments: CallExpression[152,168]
                callee: MemberExpression[152,163]
                  object: Identifier[152,158] name="events"
                  property: Identifier[159,163] name="join"
                arguments: Literal[164,167] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    outer: for (let i = 0; i < 3; i++) {
      do {
        events.push("body" + i);
        if (i === 0) continue outer;
        break outer;
      } while (false);
      events.push("bad");
    }
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];outer:for(let i=0;i<3;i++){do{events.push("body"+i);if(i===0)continue outer;break outer}while(false);events.push("bad")}console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];outer:for(let i=0;i<3;i++){do{events.push(`body`+i);if(i===0)continue outer;break outer}while(0);events.push(`bad`)}console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];outer:for(let i=0;i<3;i++){do{events.push('body'+i);if(i===0)continue outer;break outer}while(false);events.push('bad')}console.log(events.join('|'));})()

```
