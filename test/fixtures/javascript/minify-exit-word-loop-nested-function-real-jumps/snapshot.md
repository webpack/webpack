## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] do[20,22] {[22,23] name[23,29] .[29,30] name[30,34] ([34,35] function[35,43] ([43,44] )[44,45] {[45,46] for[46,49] ([49,50] name[50,53] name[54,55] =[55,56] num[56,57] ;[57,58] name[58,59] </>/<=/>=[59,60] num[60,61] ;[61,62] name[62,63] ++/--[63,65] )[65,66] {[66,67] if[67,69] ([69,70] name[70,71] ==/!=/===/!==[71,74] num[74,75] )[75,76] continue[76,84] ;[84,85] break[85,90] }[90,91] return[91,97] string[98,108|99,107]="continue" }[108,109] ([109,110] )[110,111] )[111,112] ;[112,113] continue[113,121] }[121,122] while[122,127] ([127,128] false[128,133] )[133,134] ;[134,135] name[135,142] .[142,143] name[143,146] ([146,147] name[147,153] .[153,154] name[154,158] ([158,159] string[159,162|160,161]="|" )[162,163] )[163,164] ;[164,165] }[165,166] )[166,167] ([167,168] )[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body: ExpressionStatement[0,169]
    expression: CallExpression[0,169]
      callee: ArrowFunctionExpression[1,166]
        body: BlockStatement[5,166]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: DoWhileStatement[20,135]
            body: BlockStatement[22,122]
              body[0]: ExpressionStatement[23,113]
                expression: CallExpression[23,112]
                  callee: MemberExpression[23,34]
                    object: Identifier[23,29] name="events"
                    property: Identifier[30,34] name="push"
                  arguments: CallExpression[35,111]
                    callee: FunctionExpression[35,109]
                      body: BlockStatement[45,109]
                        body[0]: ForStatement[46,91]
                          init: VariableDeclaration[50,57] kind="let"
                            declarations: VariableDeclarator[54,57]
                              id: Identifier[54,55] name="i"
                              init: Literal[56,57] value=0 raw="0"
                          test: BinaryExpression[58,61] operator="<"
                            left: Identifier[58,59] name="i"
                            right: Literal[60,61] value=2 raw="2"
                          update: UpdateExpression[62,65] operator="++"
                            argument: Identifier[62,63] name="i"
                          body: BlockStatement[66,91]
                            body[0]: IfStatement[67,85]
                              test: BinaryExpression[70,75] operator="==="
                                left: Identifier[70,71] name="i"
                                right: Literal[74,75] value=0 raw="0"
                              consequent: ContinueStatement[76,85]
                            body[1]: BreakStatement[85,90]
                        body[1]: ReturnStatement[91,108]
                          argument: Literal[98,108] value="continue" raw="'continue'"
              body[1]: ContinueStatement[113,121]
            test: Literal[128,133] value=false raw="false"
          body[2]: ExpressionStatement[135,165]
            expression: CallExpression[135,164]
              callee: MemberExpression[135,146]
                object: Identifier[135,142] name="console"
                property: Identifier[143,146] name="log"
              arguments: CallExpression[147,163]
                callee: MemberExpression[147,158]
                  object: Identifier[147,153] name="events"
                  property: Identifier[154,158] name="join"
                arguments: Literal[159,162] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    do {
      events.push(
        function () {
          for (let i = 0; i < 2; i++) {
            if (i === 0) continue;
            break;
          }
          return "continue";
        }()
      );
      continue;
    } while (false);
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];do{events.push(function(){for(let i=0;i<2;i++){if(i===0)continue;break}return"continue"}());continue}while(false);console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];events.push(function(){for(let i=0;i<2;i++)if(i!==0)break;return`continue`}()),console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];do{events.push(function(){for(let i=0;i<2;i++){if(i===0)continue;break}return 'continue'}());continue}while(false);console.log(events.join('|'));})()

```
