## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ,[19,20] name[20,27] ;[27,28] class[28,33] name[34,38] {[38,39] name[39,50] ([50,51] )[51,52] {[52,53] name[53,59] .[59,60] name[60,64] ([64,65] string[65,72|66,71]="super" )[72,73] }[73,74] name[74,77] name[78,79] ([79,80] name[80,85] )[85,86] {[86,87] name[87,93] .[93,94] name[94,98] ([98,99] string[99,105|100,104]="set:" +/-[105,106] name[106,111] )[111,112] }[112,113] }[113,114] function[114,122] name[123,127] ([127,128] )[128,129] {[129,130] name[130,136] .[136,137] name[137,141] ([141,142] string[142,148|143,147]="test" )[148,149] ;[149,150] return[150,156] false[157,162] }[162,163] class[163,168] name[169,174] extends[175,182] name[183,187] {[187,188] name[188,199] ([199,200] )[200,201] {[201,202] name[202,209] =[209,210] ([210,211] name[211,216] ([216,217] )[217,218] =>[218,220] {[220,221] super[221,226] ([226,227] )[227,228] ;[228,229] name[229,234] num[235,236] ;[236,237] name[237,241] ([241,242] )[242,243] ?[243,244] this[244,248] .[248,249] name[249,250] =[250,251] num[251,252] :[252,253] this[253,257] .[257,258] name[258,259] =[259,260] num[260,261] ;[261,262] name[262,268] .[268,269] name[269,273] ([273,274] string[274,280|275,279]="done" )[280,281] }[281,282] )[282,283] ([283,284] )[284,285] ;[285,286] name[286,292] .[292,293] name[293,297] ([297,298] string[298,311|299,310]="constructor" )[311,312] }[312,313] }[313,314] new[314,317] name[318,323] ;[323,324] name[324,331] .[331,332] name[332,336] ([336,337] ([337,338] )[338,339] =>[339,341] name[341,348] .[348,349] name[349,352] ([352,353] name[353,359] .[359,360] name[360,364] ([364,365] string[365,368|366,367]="," )[368,369] )[369,370] ,[370,371] name[371,376] =>[376,378] name[378,385] .[385,386] name[386,389] ([389,390] name[390,395] .[395,396] name[396,400] ,[400,401] name[401,407] .[407,408] name[408,412] ([412,413] string[413,416|414,415]="," )[416,417] )[417,418] )[418,419] }[419,420] )[420,421] ([421,422] )[422,423] ;[423,424] end=425
```

## parses: tree

```
Program[0,425] sourceType="module"
  body: ExpressionStatement[0,424]
    expression: CallExpression[0,423]
      callee: ArrowFunctionExpression[1,420]
        body: BlockStatement[5,420]
          body[0]: VariableDeclaration[6,28] kind="let"
            declarations[0]: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
            declarations[1]: VariableDeclarator[20,27]
              id: Identifier[20,27] name="pending"
          body[1]: ClassDeclaration[28,114]
            id: Identifier[34,38] name="Base"
            body: ClassBody[38,114]
              body[0]: MethodDefinition[39,74] kind="constructor"
                key: Identifier[39,50] name="constructor"
                value: FunctionExpression[50,74]
                  body: BlockStatement[52,74]
                    body: ExpressionStatement[53,73]
                      expression: CallExpression[53,73]
                        callee: MemberExpression[53,64]
                          object: Identifier[53,59] name="events"
                          property: Identifier[60,64] name="push"
                        arguments: Literal[65,72] value="super" raw="\"super\""
              body[1]: MethodDefinition[74,113] kind="set"
                key: Identifier[78,79] name="k"
                value: FunctionExpression[79,113]
                  params: Identifier[80,85] name="value"
                  body: BlockStatement[86,113]
                    body: ExpressionStatement[87,112]
                      expression: CallExpression[87,112]
                        callee: MemberExpression[87,98]
                          object: Identifier[87,93] name="events"
                          property: Identifier[94,98] name="push"
                        arguments: BinaryExpression[99,111] operator="+"
                          left: Literal[99,105] value="set:" raw="\"set:\""
                          right: Identifier[106,111] name="value"
          body[2]: FunctionDeclaration[114,163]
            id: Identifier[123,127] name="test"
            body: BlockStatement[129,163]
              body[0]: ExpressionStatement[130,150]
                expression: CallExpression[130,149]
                  callee: MemberExpression[130,141]
                    object: Identifier[130,136] name="events"
                    property: Identifier[137,141] name="push"
                  arguments: Literal[142,148] value="test" raw="\"test\""
              body[1]: ReturnStatement[150,162]
                argument: Literal[157,162] value=false raw="false"
          body[3]: ClassDeclaration[163,314]
            id: Identifier[169,174] name="Outer"
            superClass: Identifier[183,187] name="Base"
            body: ClassBody[187,314]
              body: MethodDefinition[188,313] kind="constructor"
                key: Identifier[188,199] name="constructor"
                value: FunctionExpression[199,313]
                  body: BlockStatement[201,313]
                    body[0]: ExpressionStatement[202,286]
                      expression: AssignmentExpression[202,285] operator="="
                        left: Identifier[202,209] name="pending"
                        right: CallExpression[210,285]
                          callee: ArrowFunctionExpression[211,282] async
                            body: BlockStatement[220,282]
                              body[0]: ExpressionStatement[221,229]
                                expression: CallExpression[221,228]
                                  callee: Super[221,226]
                              body[1]: ExpressionStatement[229,237]
                                expression: AwaitExpression[229,236]
                                  argument: Literal[235,236] value=0 raw="0"
                              body[2]: ExpressionStatement[237,262]
                                expression: ConditionalExpression[237,261]
                                  test: CallExpression[237,243]
                                    callee: Identifier[237,241] name="test"
                                  consequent: AssignmentExpression[244,252] operator="="
                                    left: MemberExpression[244,250]
                                      object: ThisExpression[244,248]
                                      property: Identifier[249,250] name="k"
                                    right: Literal[251,252] value=1 raw="1"
                                  alternate: AssignmentExpression[253,261] operator="="
                                    left: MemberExpression[253,259]
                                      object: ThisExpression[253,257]
                                      property: Identifier[258,259] name="k"
                                    right: Literal[260,261] value=2 raw="2"
                              body[3]: ExpressionStatement[262,281]
                                expression: CallExpression[262,281]
                                  callee: MemberExpression[262,273]
                                    object: Identifier[262,268] name="events"
                                    property: Identifier[269,273] name="push"
                                  arguments: Literal[274,280] value="done" raw="\"done\""
                    body[1]: ExpressionStatement[286,312]
                      expression: CallExpression[286,312]
                        callee: MemberExpression[286,297]
                          object: Identifier[286,292] name="events"
                          property: Identifier[293,297] name="push"
                        arguments: Literal[298,311] value="constructor" raw="\"constructor\""
          body[4]: ExpressionStatement[314,324]
            expression: NewExpression[314,323]
              callee: Identifier[318,323] name="Outer"
          body[5]: ExpressionStatement[324,419]
            expression: CallExpression[324,419]
              callee: MemberExpression[324,336]
                object: Identifier[324,331] name="pending"
                property: Identifier[332,336] name="then"
              arguments[0]: ArrowFunctionExpression[337,370] expression
                body: CallExpression[341,370]
                  callee: MemberExpression[341,352]
                    object: Identifier[341,348] name="console"
                    property: Identifier[349,352] name="log"
                  arguments: CallExpression[353,369]
                    callee: MemberExpression[353,364]
                      object: Identifier[353,359] name="events"
                      property: Identifier[360,364] name="join"
                    arguments: Literal[365,368] value="," raw="\",\""
              arguments[1]: ArrowFunctionExpression[371,418] expression
                params: Identifier[371,376] name="error"
                body: CallExpression[378,418]
                  callee: MemberExpression[378,389]
                    object: Identifier[378,385] name="console"
                    property: Identifier[386,389] name="log"
                  arguments[0]: MemberExpression[390,400]
                    object: Identifier[390,395] name="error"
                    property: Identifier[396,400] name="name"
                  arguments[1]: CallExpression[401,417]
                    callee: MemberExpression[401,412]
                      object: Identifier[401,407] name="events"
                      property: Identifier[408,412] name="join"
                    arguments: Literal[413,416] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [], pending;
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
      constructor() {
        pending =
          (
            async () => {
              super();
              await 0;
              test() ? this.k = 1 : this.k = 2;
              events.push("done");
            }
          )();
        events.push("constructor");
      }
    }
    new Outer();
    pending.then(
      () => console.log(events.join(",")),
      (error) => console.log(error.name, events.join(","))
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[],pending;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return false}class Outer extends Base{constructor(){pending=(async()=>{super();await 0;test()?this.k=1:this.k=2;events.push("done")})();events.push("constructor")}}new Outer;pending.then(()=>console.log(events.join(",")),error=>console.log(error.name,events.join(",")))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[],pending;class Base{constructor(){events.push(`super`)}set k(value){events.push(`set:`+value)}}class Outer extends Base{constructor(){pending=(async()=>{super(),await 0,events.push(`test`),this.k=2,events.push(`done`)})(),events.push(`constructor`)}}new Outer,pending.then(()=>console.log(events.join(`,`)),error=>console.log(error.name,events.join(`,`)))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[],pending;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return false}class Outer extends Base{constructor(){pending=(async()=>{super();await 0;test()?this.k=1:this.k=2;events.push("done")})();events.push("constructor")}}new Outer;pending.then(()=>console.log(events.join(",")),error=>console.log(error.name,events.join(",")))})();

```
