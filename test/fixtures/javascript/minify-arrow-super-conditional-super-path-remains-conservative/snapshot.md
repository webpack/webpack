## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] class[20,25] name[26,30] {[30,31] name[31,42] ([42,43] )[43,44] {[44,45] name[45,51] .[51,52] name[52,56] ([56,57] string[57,64|58,63]="super" )[64,65] }[65,66] name[66,69] name[70,71] ([71,72] name[72,77] )[77,78] {[78,79] name[79,85] .[85,86] name[86,90] ([90,91] string[91,97|92,96]="set:" +/-[97,98] name[98,103] )[103,104] }[104,105] }[105,106] function[106,114] name[115,119] ([119,120] )[120,121] {[121,122] name[122,128] .[128,129] name[129,133] ([133,134] string[134,140|135,139]="test" )[140,141] ;[141,142] return[142,148] false[149,154] }[154,155] class[155,160] name[161,166] extends[167,174] name[175,179] {[179,180] name[180,191] ([191,192] name[192,196] )[196,197] {[197,198] ([198,199] ([199,200] )[200,201] =>[201,203] {[203,204] if[204,206] ([206,207] name[207,211] )[211,212] super[212,217] ([217,218] )[218,219] ;[219,220] name[220,224] ([224,225] )[225,226] ?[226,227] this[227,231] .[231,232] name[232,233] =[233,234] num[234,235] :[235,236] this[236,240] .[240,241] name[241,242] =[242,243] num[243,244] }[244,245] )[245,246] ([246,247] )[247,248] }[248,249] }[249,250] for[250,253] ([253,254] const[254,259] name[260,264] name[265,267] [[268,269] true[269,273] ,[273,274] false[274,279] ][279,280] )[280,281] try[281,284] {[284,285] new[285,288] name[289,294] ([294,295] name[295,299] )[299,300] }[300,301] catch[301,306] ([306,307] name[307,312] )[312,313] {[313,314] name[314,320] .[320,321] name[321,325] ([325,326] name[326,331] .[331,332] name[332,336] )[336,337] }[337,338] name[338,345] .[345,346] name[346,349] ([349,350] name[350,356] .[356,357] name[357,361] ([361,362] string[362,365|363,364]="," )[365,366] )[366,367] }[367,368] )[368,369] ([369,370] )[370,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body: ExpressionStatement[0,372]
    expression: CallExpression[0,371]
      callee: ArrowFunctionExpression[1,368]
        body: BlockStatement[5,368]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: ClassDeclaration[20,106]
            id: Identifier[26,30] name="Base"
            body: ClassBody[30,106]
              body[0]: MethodDefinition[31,66] kind="constructor"
                key: Identifier[31,42] name="constructor"
                value: FunctionExpression[42,66]
                  body: BlockStatement[44,66]
                    body: ExpressionStatement[45,65]
                      expression: CallExpression[45,65]
                        callee: MemberExpression[45,56]
                          object: Identifier[45,51] name="events"
                          property: Identifier[52,56] name="push"
                        arguments: Literal[57,64] value="super" raw="\"super\""
              body[1]: MethodDefinition[66,105] kind="set"
                key: Identifier[70,71] name="k"
                value: FunctionExpression[71,105]
                  params: Identifier[72,77] name="value"
                  body: BlockStatement[78,105]
                    body: ExpressionStatement[79,104]
                      expression: CallExpression[79,104]
                        callee: MemberExpression[79,90]
                          object: Identifier[79,85] name="events"
                          property: Identifier[86,90] name="push"
                        arguments: BinaryExpression[91,103] operator="+"
                          left: Literal[91,97] value="set:" raw="\"set:\""
                          right: Identifier[98,103] name="value"
          body[2]: FunctionDeclaration[106,155]
            id: Identifier[115,119] name="test"
            body: BlockStatement[121,155]
              body[0]: ExpressionStatement[122,142]
                expression: CallExpression[122,141]
                  callee: MemberExpression[122,133]
                    object: Identifier[122,128] name="events"
                    property: Identifier[129,133] name="push"
                  arguments: Literal[134,140] value="test" raw="\"test\""
              body[1]: ReturnStatement[142,154]
                argument: Literal[149,154] value=false raw="false"
          body[3]: ClassDeclaration[155,250]
            id: Identifier[161,166] name="Outer"
            superClass: Identifier[175,179] name="Base"
            body: ClassBody[179,250]
              body: MethodDefinition[180,249] kind="constructor"
                key: Identifier[180,191] name="constructor"
                value: FunctionExpression[191,249]
                  params: Identifier[192,196] name="flag"
                  body: BlockStatement[197,249]
                    body: ExpressionStatement[198,248]
                      expression: CallExpression[198,248]
                        callee: ArrowFunctionExpression[199,245]
                          body: BlockStatement[203,245]
                            body[0]: IfStatement[204,220]
                              test: Identifier[207,211] name="flag"
                              consequent: ExpressionStatement[212,220]
                                expression: CallExpression[212,219]
                                  callee: Super[212,217]
                            body[1]: ExpressionStatement[220,244]
                              expression: ConditionalExpression[220,244]
                                test: CallExpression[220,226]
                                  callee: Identifier[220,224] name="test"
                                consequent: AssignmentExpression[227,235] operator="="
                                  left: MemberExpression[227,233]
                                    object: ThisExpression[227,231]
                                    property: Identifier[232,233] name="k"
                                  right: Literal[234,235] value=1 raw="1"
                                alternate: AssignmentExpression[236,244] operator="="
                                  left: MemberExpression[236,242]
                                    object: ThisExpression[236,240]
                                    property: Identifier[241,242] name="k"
                                  right: Literal[243,244] value=2 raw="2"
          body[4]: ForOfStatement[250,338]
            left: VariableDeclaration[254,264] kind="const"
              declarations: VariableDeclarator[260,264]
                id: Identifier[260,264] name="flag"
            right: ArrayExpression[268,280]
              elements[0]: Literal[269,273] value=true raw="true"
              elements[1]: Literal[274,279] value=false raw="false"
            body: TryStatement[281,338]
              block: BlockStatement[284,301]
                body: ExpressionStatement[285,300]
                  expression: NewExpression[285,300]
                    callee: Identifier[289,294] name="Outer"
                    arguments: Identifier[295,299] name="flag"
              handler: CatchClause[301,338]
                param: Identifier[307,312] name="error"
                body: BlockStatement[313,338]
                  body: ExpressionStatement[314,337]
                    expression: CallExpression[314,337]
                      callee: MemberExpression[314,325]
                        object: Identifier[314,320] name="events"
                        property: Identifier[321,325] name="push"
                      arguments: MemberExpression[326,336]
                        object: Identifier[326,331] name="error"
                        property: Identifier[332,336] name="name"
          body[5]: ExpressionStatement[338,367]
            expression: CallExpression[338,367]
              callee: MemberExpression[338,349]
                object: Identifier[338,345] name="console"
                property: Identifier[346,349] name="log"
              arguments: CallExpression[350,366]
                callee: MemberExpression[350,361]
                  object: Identifier[350,356] name="events"
                  property: Identifier[357,361] name="join"
                arguments: Literal[362,365] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    class Base {
      constructor() {
        events.push("super");
      }
      set k(value) {
        events.push("set:" + value);
      }
    }
    function test() {
      events.push("test");
      return false;
    }
    class Outer extends Base {
      constructor(flag) {
        (
          () => {
            if (flag) super();
            test() ? this.k = 1 : this.k = 2;
          }
        )();
      }
    }
    for (const flag of [true, false]) try {
      new Outer(flag);
    } catch (error) {
      events.push(error.name);
    }
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return false}class Outer extends Base{constructor(flag){(()=>{if(flag)super();test()?this.k=1:this.k=2})()}}for(const flag of[true,false])try{new Outer(flag)}catch(error){events.push(error.name)}console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[];class Base{constructor(){events.push(`super`)}set k(value){events.push(`set:`+value)}}class Outer extends Base{constructor(flag){flag&&super(),events.push(`test`),this.k=2}}for(let flag of[!0,!1])try{new Outer(flag)}catch(error){events.push(error.name)}console.log(events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return false}class Outer extends Base{constructor(flag){(()=>{if(flag)super();test()?this.k=1:this.k=2})()}}for(const flag of [true,false])try{new Outer(flag)}catch(error){events.push(error.name)}console.log(events.join(","))})();

```
