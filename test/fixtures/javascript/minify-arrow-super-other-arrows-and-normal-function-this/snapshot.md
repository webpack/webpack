## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] class[20,25] name[26,30] {[30,31] name[31,34] name[35,36] ([36,37] name[37,42] )[42,43] {[43,44] name[44,50] .[50,51] name[51,55] ([55,56] string[56,62|57,61]="set:" +/-[62,63] name[63,68] )[68,69] }[69,70] }[70,71] function[71,79] name[80,84] ([84,85] name[85,90] )[90,91] {[91,92] name[92,98] .[98,99] name[99,103] ([103,104] name[104,109] )[109,110] ;[110,111] return[111,117] true[118,122] }[122,123] class[123,128] name[129,134] extends[135,142] name[143,147] {[147,148] name[148,159] ([159,160] )[160,161] {[161,162] name[162,165] name[166,172] =[172,173] ([173,174] )[174,175] =>[175,177] {[177,178] name[178,182] ([182,183] string[183,191|184,190]="before" )[191,192] ?[192,193] this[193,197] .[197,198] name[198,199] =[199,200] num[200,201] :[201,202] this[202,206] .[206,207] name[207,208] =[208,209] num[209,210] }[210,211] ,[211,212] name[212,222] =[222,223] ([223,224] )[224,225] =>[225,227] {[227,228] super[228,233] ([233,234] )[234,235] ;[235,236] name[236,240] ([240,241] string[241,249|242,248]="inside" )[249,250] ?[250,251] this[251,255] .[255,256] name[256,257] =[257,258] num[258,259] :[259,260] this[260,264] .[264,265] name[265,266] =[266,267] num[267,268] }[268,269] ;[269,270] try[270,273] {[273,274] name[274,280] ([280,281] )[281,282] }[282,283] catch[283,288] ([288,289] name[289,294] )[294,295] {[295,296] name[296,302] .[302,303] name[303,307] ([307,308] name[308,313] .[313,314] name[314,318] )[318,319] }[319,320] name[320,330] ([330,331] )[331,332] ;[332,333] name[333,339] ([339,340] )[340,341] ;[341,342] name[342,345] name[346,351] =[351,352] ([352,353] )[353,354] =>[354,356] {[356,357] name[357,361] ([361,362] string[362,369|363,368]="after" )[369,370] ?[370,371] this[371,375] .[375,376] name[376,377] =[377,378] num[378,379] :[379,380] this[380,384] .[384,385] name[385,386] =[386,387] num[387,388] }[388,389] ;[389,390] name[390,395] ([395,396] )[396,397] ;[397,398] function[398,406] name[407,413] ([413,414] )[414,415] {[415,416] name[416,420] ([420,421] string[421,429|422,428]="normal" )[429,430] ?[430,431] this[431,435] .[435,436] name[436,437] =[437,438] num[438,439] :[439,440] this[440,444] .[444,445] name[445,446] =[446,447] num[447,448] }[448,449] name[449,455] .[455,456] name[456,460] ([460,461] {[461,462] name[462,465] name[466,467] ([467,468] name[468,473] )[473,474] {[474,475] name[475,481] .[481,482] name[482,486] ([486,487] string[487,500|488,499]="normal set:" +/-[500,501] name[501,506] )[506,507] }[507,508] }[508,509] )[509,510] }[510,511] }[511,512] new[512,515] name[516,521] ;[521,522] name[522,529] .[529,530] name[530,533] ([533,534] name[534,540] .[540,541] name[541,545] ([545,546] string[546,549|547,548]="," )[549,550] )[550,551] }[551,552] )[552,553] ([553,554] )[554,555] ;[555,556] end=557
```

## parses: tree

```
Program[0,557] sourceType="module"
  body: ExpressionStatement[0,556]
    expression: CallExpression[0,555]
      callee: ArrowFunctionExpression[1,552]
        body: BlockStatement[5,552]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: ClassDeclaration[20,71]
            id: Identifier[26,30] name="Base"
            body: ClassBody[30,71]
              body: MethodDefinition[31,70] kind="set"
                key: Identifier[35,36] name="k"
                value: FunctionExpression[36,70]
                  params: Identifier[37,42] name="value"
                  body: BlockStatement[43,70]
                    body: ExpressionStatement[44,69]
                      expression: CallExpression[44,69]
                        callee: MemberExpression[44,55]
                          object: Identifier[44,50] name="events"
                          property: Identifier[51,55] name="push"
                        arguments: BinaryExpression[56,68] operator="+"
                          left: Literal[56,62] value="set:" raw="\"set:\""
                          right: Identifier[63,68] name="value"
          body[2]: FunctionDeclaration[71,123]
            id: Identifier[80,84] name="test"
            params: Identifier[85,90] name="label"
            body: BlockStatement[91,123]
              body[0]: ExpressionStatement[92,111]
                expression: CallExpression[92,110]
                  callee: MemberExpression[92,103]
                    object: Identifier[92,98] name="events"
                    property: Identifier[99,103] name="push"
                  arguments: Identifier[104,109] name="label"
              body[1]: ReturnStatement[111,122]
                argument: Literal[118,122] value=true raw="true"
          body[3]: ClassDeclaration[123,512]
            id: Identifier[129,134] name="Outer"
            superClass: Identifier[143,147] name="Base"
            body: ClassBody[147,512]
              body: MethodDefinition[148,511] kind="constructor"
                key: Identifier[148,159] name="constructor"
                value: FunctionExpression[159,511]
                  body: BlockStatement[161,511]
                    body[0]: VariableDeclaration[162,270] kind="let"
                      declarations[0]: VariableDeclarator[166,211]
                        id: Identifier[166,172] name="before"
                        init: ArrowFunctionExpression[173,211]
                          body: BlockStatement[177,211]
                            body: ExpressionStatement[178,210]
                              expression: ConditionalExpression[178,210]
                                test: CallExpression[178,192]
                                  callee: Identifier[178,182] name="test"
                                  arguments: Literal[183,191] value="before" raw="\"before\""
                                consequent: AssignmentExpression[193,201] operator="="
                                  left: MemberExpression[193,199]
                                    object: ThisExpression[193,197]
                                    property: Identifier[198,199] name="k"
                                  right: Literal[200,201] value=1 raw="1"
                                alternate: AssignmentExpression[202,210] operator="="
                                  left: MemberExpression[202,208]
                                    object: ThisExpression[202,206]
                                    property: Identifier[207,208] name="k"
                                  right: Literal[209,210] value=2 raw="2"
                      declarations[1]: VariableDeclarator[212,269]
                        id: Identifier[212,222] name="initialize"
                        init: ArrowFunctionExpression[223,269]
                          body: BlockStatement[227,269]
                            body[0]: ExpressionStatement[228,236]
                              expression: CallExpression[228,235]
                                callee: Super[228,233]
                            body[1]: ExpressionStatement[236,268]
                              expression: ConditionalExpression[236,268]
                                test: CallExpression[236,250]
                                  callee: Identifier[236,240] name="test"
                                  arguments: Literal[241,249] value="inside" raw="\"inside\""
                                consequent: AssignmentExpression[251,259] operator="="
                                  left: MemberExpression[251,257]
                                    object: ThisExpression[251,255]
                                    property: Identifier[256,257] name="k"
                                  right: Literal[258,259] value=3 raw="3"
                                alternate: AssignmentExpression[260,268] operator="="
                                  left: MemberExpression[260,266]
                                    object: ThisExpression[260,264]
                                    property: Identifier[265,266] name="k"
                                  right: Literal[267,268] value=4 raw="4"
                    body[1]: TryStatement[270,320]
                      block: BlockStatement[273,283]
                        body: ExpressionStatement[274,282]
                          expression: CallExpression[274,282]
                            callee: Identifier[274,280] name="before"
                      handler: CatchClause[283,320]
                        param: Identifier[289,294] name="error"
                        body: BlockStatement[295,320]
                          body: ExpressionStatement[296,319]
                            expression: CallExpression[296,319]
                              callee: MemberExpression[296,307]
                                object: Identifier[296,302] name="events"
                                property: Identifier[303,307] name="push"
                              arguments: MemberExpression[308,318]
                                object: Identifier[308,313] name="error"
                                property: Identifier[314,318] name="name"
                    body[2]: ExpressionStatement[320,333]
                      expression: CallExpression[320,332]
                        callee: Identifier[320,330] name="initialize"
                    body[3]: ExpressionStatement[333,342]
                      expression: CallExpression[333,341]
                        callee: Identifier[333,339] name="before"
                    body[4]: VariableDeclaration[342,390] kind="let"
                      declarations: VariableDeclarator[346,389]
                        id: Identifier[346,351] name="after"
                        init: ArrowFunctionExpression[352,389]
                          body: BlockStatement[356,389]
                            body: ExpressionStatement[357,388]
                              expression: ConditionalExpression[357,388]
                                test: CallExpression[357,370]
                                  callee: Identifier[357,361] name="test"
                                  arguments: Literal[362,369] value="after" raw="\"after\""
                                consequent: AssignmentExpression[371,379] operator="="
                                  left: MemberExpression[371,377]
                                    object: ThisExpression[371,375]
                                    property: Identifier[376,377] name="k"
                                  right: Literal[378,379] value=5 raw="5"
                                alternate: AssignmentExpression[380,388] operator="="
                                  left: MemberExpression[380,386]
                                    object: ThisExpression[380,384]
                                    property: Identifier[385,386] name="k"
                                  right: Literal[387,388] value=6 raw="6"
                    body[5]: ExpressionStatement[390,398]
                      expression: CallExpression[390,397]
                        callee: Identifier[390,395] name="after"
                    body[6]: FunctionDeclaration[398,449]
                      id: Identifier[407,413] name="normal"
                      body: BlockStatement[415,449]
                        body: ExpressionStatement[416,448]
                          expression: ConditionalExpression[416,448]
                            test: CallExpression[416,430]
                              callee: Identifier[416,420] name="test"
                              arguments: Literal[421,429] value="normal" raw="\"normal\""
                            consequent: AssignmentExpression[431,439] operator="="
                              left: MemberExpression[431,437]
                                object: ThisExpression[431,435]
                                property: Identifier[436,437] name="k"
                              right: Literal[438,439] value=7 raw="7"
                            alternate: AssignmentExpression[440,448] operator="="
                              left: MemberExpression[440,446]
                                object: ThisExpression[440,444]
                                property: Identifier[445,446] name="k"
                              right: Literal[447,448] value=8 raw="8"
                    body[7]: ExpressionStatement[449,510]
                      expression: CallExpression[449,510]
                        callee: MemberExpression[449,460]
                          object: Identifier[449,455] name="normal"
                          property: Identifier[456,460] name="call"
                        arguments: ObjectExpression[461,509]
                          properties: Property[462,508] kind="set"
                            key: Identifier[466,467] name="k"
                            value: FunctionExpression[467,508]
                              params: Identifier[468,473] name="value"
                              body: BlockStatement[474,508]
                                body: ExpressionStatement[475,507]
                                  expression: CallExpression[475,507]
                                    callee: MemberExpression[475,486]
                                      object: Identifier[475,481] name="events"
                                      property: Identifier[482,486] name="push"
                                    arguments: BinaryExpression[487,506] operator="+"
                                      left: Literal[487,500] value="normal set:" raw="\"normal set:\""
                                      right: Identifier[501,506] name="value"
          body[4]: ExpressionStatement[512,522]
            expression: NewExpression[512,521]
              callee: Identifier[516,521] name="Outer"
          body[5]: ExpressionStatement[522,551]
            expression: CallExpression[522,551]
              callee: MemberExpression[522,533]
                object: Identifier[522,529] name="console"
                property: Identifier[530,533] name="log"
              arguments: CallExpression[534,550]
                callee: MemberExpression[534,545]
                  object: Identifier[534,540] name="events"
                  property: Identifier[541,545] name="join"
                arguments: Literal[546,549] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    class Base {
      set k(value) {
        events.push("set:" + value);
      }
    }
    function test(label) {
      events.push(label);
      return true;
    }
    class Outer extends Base {
      constructor() {
        let before =
          () => {
            test("before") ? this.k = 1 : this.k = 2;
          },
        initialize =
          () => {
            super();
            test("inside") ? this.k = 3 : this.k = 4;
          };
        try {
          before();
        } catch (error) {
          events.push(error.name);
        }
        initialize();
        before();
        let after =
          () => {
            test("after") ? this.k = 5 : this.k = 6;
          };
        after();
        function normal() {
          test("normal") ? this.k = 7 : this.k = 8;
        }
        normal.call(
          {
            set k(value) {
              events.push("normal set:" + value);
            }
          }
        );
      }
    }
    new Outer;
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];class Base{set k(value){events.push("set:"+value)}}function test(label){events.push(label);return true}class Outer extends Base{constructor(){let before=()=>{test("before")?this.k=1:this.k=2},initialize=()=>{super();test("inside")?this.k=3:this.k=4};try{before()}catch(error){events.push(error.name)}initialize();before();let after=()=>{test("after")?this.k=5:this.k=6};after();function normal(){test("normal")?this.k=7:this.k=8}normal.call({set k(value){events.push("normal set:"+value)}})}}new Outer;console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
(()=>{let events=[];class Base{set k(value){events.push(`set:`+value)}}function test(label){events.push(label);return!0}class Outer extends Base{constructor(){let before=()=>{test(`before`)?this.k=1:this.k=2};try{before()}catch(error){events.push(error.name)}super(),this.k=test(`inside`)?3:4,before(),test(`after`)?this.k=5:this.k=6,function(){this.k=test(`normal`)?7:8}.call({set k(value){events.push(`normal set:`+value)}})}}new Outer,console.log(events.join(`,`))})();
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];class Base{set k(value){events.push("set:"+value)}}function test(label){events.push(label);return true}class Outer extends Base{constructor(){let before=()=>{test("before")?this.k=1:this.k=2},initialize=()=>{super();test("inside")?this.k=3:this.k=4};try{before()}catch(error){events.push(error.name)}initialize();before();let after=()=>{test("after")?this.k=5:this.k=6};after();function normal(){test("normal")?this.k=7:this.k=8}normal.call({set k(value){events.push("normal set:"+value)}})}}new Outer;console.log(events.join(","))})();

```
