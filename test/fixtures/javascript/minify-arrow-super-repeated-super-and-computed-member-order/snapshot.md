## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ,[19,20] name[20,25] ;[25,26] class[26,31] name[32,36] {[36,37] name[37,48] ([48,49] )[49,50] {[50,51] name[51,57] .[57,58] name[58,62] ([62,63] string[63,70|64,69]="super" )[70,71] }[71,72] name[72,75] name[76,77] ([77,78] name[78,83] )[83,84] {[84,85] name[85,91] .[91,92] name[92,96] ([96,97] string[97,103|98,102]="set:" +/-[103,104] name[104,109] )[109,110] }[110,111] }[111,112] function[112,120] name[121,125] ([125,126] )[126,127] {[127,128] name[128,134] .[134,135] name[135,139] ([139,140] string[140,146|141,145]="test" )[146,147] ;[147,148] return[148,154] true[155,159] }[159,160] function[160,168] name[169,172] ([172,173] )[173,174] {[174,175] name[175,181] .[181,182] name[182,186] ([186,187] string[187,192|188,191]="key" )[192,193] ;[193,194] return[194,200] string[201,204|202,203]="k" }[204,205] class[205,210] name[211,216] extends[217,224] name[225,229] {[229,230] name[230,241] ([241,242] )[242,243] {[243,244] name[244,249] =[249,250] ([250,251] )[251,252] =>[252,254] {[254,255] super[255,260] ([260,261] )[261,262] ;[262,263] comment[263,279|265,277|263,265]/* name[279,283] ([283,284] )[284,285] ?[285,286] this[286,290] [[290,291] name[291,294] ([294,295] )[295,296] ][296,297] =[297,298] num[298,299] :[299,300] this[300,304] [[304,305] name[305,308] ([308,309] )[309,310] ][310,311] =[311,312] num[312,313] }[313,314] ;[314,315] name[315,320] ([320,321] )[321,322] }[322,323] }[323,324] new[324,327] name[328,333] ;[333,334] try[334,337] {[337,338] name[338,343] ([343,344] )[344,345] }[345,346] catch[346,351] ([351,352] name[352,357] )[357,358] {[358,359] name[359,365] .[365,366] name[366,370] ([370,371] name[371,376] .[376,377] name[377,381] )[381,382] }[382,383] name[383,390] .[390,391] name[391,394] ([394,395] name[395,401] .[401,402] name[402,406] ([406,407] string[407,410|408,409]="," )[410,411] )[411,412] }[412,413] )[413,414] ([414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body: ExpressionStatement[0,417]
    expression: CallExpression[0,416]
      callee: ArrowFunctionExpression[1,413]
        body: BlockStatement[5,413]
          body[0]: VariableDeclaration[6,26] kind="let"
            declarations[0]: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
            declarations[1]: VariableDeclarator[20,25]
              id: Identifier[20,25] name="again"
          body[1]: ClassDeclaration[26,112]
            id: Identifier[32,36] name="Base"
            body: ClassBody[36,112]
              body[0]: MethodDefinition[37,72] kind="constructor"
                key: Identifier[37,48] name="constructor"
                value: FunctionExpression[48,72]
                  body: BlockStatement[50,72]
                    body: ExpressionStatement[51,71]
                      expression: CallExpression[51,71]
                        callee: MemberExpression[51,62]
                          object: Identifier[51,57] name="events"
                          property: Identifier[58,62] name="push"
                        arguments: Literal[63,70] value="super" raw="\"super\""
              body[1]: MethodDefinition[72,111] kind="set"
                key: Identifier[76,77] name="k"
                value: FunctionExpression[77,111]
                  params: Identifier[78,83] name="value"
                  body: BlockStatement[84,111]
                    body: ExpressionStatement[85,110]
                      expression: CallExpression[85,110]
                        callee: MemberExpression[85,96]
                          object: Identifier[85,91] name="events"
                          property: Identifier[92,96] name="push"
                        arguments: BinaryExpression[97,109] operator="+"
                          left: Literal[97,103] value="set:" raw="\"set:\""
                          right: Identifier[104,109] name="value"
          body[2]: FunctionDeclaration[112,160]
            id: Identifier[121,125] name="test"
            body: BlockStatement[127,160]
              body[0]: ExpressionStatement[128,148]
                expression: CallExpression[128,147]
                  callee: MemberExpression[128,139]
                    object: Identifier[128,134] name="events"
                    property: Identifier[135,139] name="push"
                  arguments: Literal[140,146] value="test" raw="\"test\""
              body[1]: ReturnStatement[148,159]
                argument: Literal[155,159] value=true raw="true"
          body[3]: FunctionDeclaration[160,205]
            id: Identifier[169,172] name="key"
            body: BlockStatement[174,205]
              body[0]: ExpressionStatement[175,194]
                expression: CallExpression[175,193]
                  callee: MemberExpression[175,186]
                    object: Identifier[175,181] name="events"
                    property: Identifier[182,186] name="push"
                  arguments: Literal[187,192] value="key" raw="\"key\""
              body[1]: ReturnStatement[194,204]
                argument: Literal[201,204] value="k" raw="\"k\""
          body[4]: ClassDeclaration[205,324]
            id: Identifier[211,216] name="Outer"
            superClass: Identifier[225,229] name="Base"
            body: ClassBody[229,324]
              body: MethodDefinition[230,323] kind="constructor"
                key: Identifier[230,241] name="constructor"
                value: FunctionExpression[241,323]
                  body: BlockStatement[243,323]
                    body[0]: ExpressionStatement[244,315]
                      expression: AssignmentExpression[244,314] operator="="
                        left: Identifier[244,249] name="again"
                        right: ArrowFunctionExpression[250,314]
                          body: BlockStatement[254,314]
                            body[0]: ExpressionStatement[255,263]
                              expression: CallExpression[255,262]
                                callee: Super[255,260]
                            body[1]: ExpressionStatement[279,313]
                              expression: ConditionalExpression[279,313]
                                test: CallExpression[279,285]
                                  callee: Identifier[279,283] name="test"
                                consequent: AssignmentExpression[286,299] operator="="
                                  left: MemberExpression[286,297] computed
                                    object: ThisExpression[286,290]
                                    property: CallExpression[291,296]
                                      callee: Identifier[291,294] name="key"
                                  right: Literal[298,299] value=1 raw="1"
                                alternate: AssignmentExpression[300,313] operator="="
                                  left: MemberExpression[300,311] computed
                                    object: ThisExpression[300,304]
                                    property: CallExpression[305,310]
                                      callee: Identifier[305,308] name="key"
                                  right: Literal[312,313] value=2 raw="2"
                    body[1]: ExpressionStatement[315,322]
                      expression: CallExpression[315,322]
                        callee: Identifier[315,320] name="again"
          body[5]: ExpressionStatement[324,334]
            expression: NewExpression[324,333]
              callee: Identifier[328,333] name="Outer"
          body[6]: TryStatement[334,383]
            block: BlockStatement[337,346]
              body: ExpressionStatement[338,345]
                expression: CallExpression[338,345]
                  callee: Identifier[338,343] name="again"
            handler: CatchClause[346,383]
              param: Identifier[352,357] name="error"
              body: BlockStatement[358,383]
                body: ExpressionStatement[359,382]
                  expression: CallExpression[359,382]
                    callee: MemberExpression[359,370]
                      object: Identifier[359,365] name="events"
                      property: Identifier[366,370] name="push"
                    arguments: MemberExpression[371,381]
                      object: Identifier[371,376] name="error"
                      property: Identifier[377,381] name="name"
          body[7]: ExpressionStatement[383,412]
            expression: CallExpression[383,412]
              callee: MemberExpression[383,394]
                object: Identifier[383,390] name="console"
                property: Identifier[391,394] name="log"
              arguments: CallExpression[395,411]
                callee: MemberExpression[395,406]
                  object: Identifier[395,401] name="events"
                  property: Identifier[402,406] name="join"
                arguments: Literal[407,410] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [], again;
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
      return true;
    }
    function key() {
      events.push("key");
      return "k";
    }
    class Outer extends Base {
      constructor() {
        again =
          () => {
            super();
            test() ? this[key()] = 1 : this[key()] = 2;
          };
        again();
      }
    }
    new Outer;
    try {
      again();
    } catch (error) {
      events.push(error.name);
    }
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[],again;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return true}function key(){events.push("key");return"k"}class Outer extends Base{constructor(){again=()=>{super();test()?this[key()]=1:this[key()]=2};again()}}new Outer;try{again()}catch(error){events.push(error.name)}console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"format":{"comments":"all"},"mode":"minify"}: code

```
(()=>{let events=[],again;class Base{constructor(){events.push(`super`)}set k(value){events.push(`set:`+value)}}function key(){events.push(`key`);return`k`}class Outer extends Base{constructor(){(again=()=>{super();/* keep order */(function(){events.push(`test`);return!0})()?this[key()]=1:this[key()]=2})()}}new Outer;try{again()}catch(error){events.push(error.name)}console.log(events.join(`,`))})();
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[],again;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return true}function key(){events.push("key");return "k"}class Outer extends Base{constructor(){again=()=>{super();/* keep order */test()?this[key()]=1:this[key()]=2};again()}}new Outer;try{again()}catch(error){events.push(error.name)}console.log(events.join(","))})();

```
