## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ,[19,20] name[20,25] ;[25,26] class[26,31] name[32,36] {[36,37] name[37,48] ([48,49] )[49,50] {[50,51] name[51,57] .[57,58] name[58,62] ([62,63] string[63,70|64,69]="super" )[70,71] }[71,72] name[72,75] name[76,77] ([77,78] name[78,83] )[83,84] {[84,85] name[85,91] .[91,92] name[92,96] ([96,97] string[97,103|98,102]="set:" +/-[103,104] name[104,109] )[109,110] }[110,111] }[111,112] function[112,120] name[121,125] ([125,126] )[126,127] {[127,128] name[128,134] .[134,135] name[135,139] ([139,140] string[140,146|141,145]="test" )[146,147] ;[147,148] return[148,154] true[155,159] }[159,160] class[160,165] name[166,171] extends[172,179] name[180,184] {[184,185] name[185,196] ([196,197] )[197,198] {[198,199] name[199,204] =[204,205] ([205,206] )[206,207] =>[207,209] {[209,210] super[210,215] ([215,216] )[216,217] ;[217,218] name[218,222] ([222,223] )[223,224] ?[224,225] this[225,229] .[229,230] name[230,231] =[231,232] num[232,233] :[233,234] this[234,238] .[238,239] name[239,240] =[240,241] num[241,242] }[242,243] ;[243,244] try[244,247] {[247,248] this[248,252] ;[252,253] name[253,259] .[259,260] name[260,264] ([264,265] string[265,281|266,280]="bad outer this" )[281,282] }[282,283] catch[283,288] ([288,289] name[289,294] )[294,295] {[295,296] name[296,302] .[302,303] name[303,307] ([307,308] name[308,313] .[313,314] name[314,318] )[318,319] }[319,320] return[320,326] {[326,327] name[327,330] :[330,331] string[331,341|332,340]="returned" }[341,342] }[342,343] }[343,344] name[344,347] name[348,354] =[354,355] new[355,358] name[359,364] ;[364,365] name[365,371] .[371,372] name[372,376] ([376,377] name[377,383] .[383,384] name[384,387] )[387,388] ;[388,389] name[389,394] ([394,395] )[395,396] ;[396,397] name[397,404] .[404,405] name[405,408] ([408,409] name[409,415] .[415,416] name[416,420] ([420,421] string[421,424|422,423]="," )[424,425] )[425,426] }[426,427] )[427,428] ([428,429] )[429,430] ;[430,431] end=432
```

## parses: tree

```
Program[0,432] sourceType="module"
  body: ExpressionStatement[0,431]
    expression: CallExpression[0,430]
      callee: ArrowFunctionExpression[1,427]
        body: BlockStatement[5,427]
          body[0]: VariableDeclaration[6,26] kind="let"
            declarations[0]: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
            declarations[1]: VariableDeclarator[20,25]
              id: Identifier[20,25] name="later"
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
          body[3]: ClassDeclaration[160,344]
            id: Identifier[166,171] name="Outer"
            superClass: Identifier[180,184] name="Base"
            body: ClassBody[184,344]
              body: MethodDefinition[185,343] kind="constructor"
                key: Identifier[185,196] name="constructor"
                value: FunctionExpression[196,343]
                  body: BlockStatement[198,343]
                    body[0]: ExpressionStatement[199,244]
                      expression: AssignmentExpression[199,243] operator="="
                        left: Identifier[199,204] name="later"
                        right: ArrowFunctionExpression[205,243]
                          body: BlockStatement[209,243]
                            body[0]: ExpressionStatement[210,218]
                              expression: CallExpression[210,217]
                                callee: Super[210,215]
                            body[1]: ExpressionStatement[218,242]
                              expression: ConditionalExpression[218,242]
                                test: CallExpression[218,224]
                                  callee: Identifier[218,222] name="test"
                                consequent: AssignmentExpression[225,233] operator="="
                                  left: MemberExpression[225,231]
                                    object: ThisExpression[225,229]
                                    property: Identifier[230,231] name="k"
                                  right: Literal[232,233] value=1 raw="1"
                                alternate: AssignmentExpression[234,242] operator="="
                                  left: MemberExpression[234,240]
                                    object: ThisExpression[234,238]
                                    property: Identifier[239,240] name="k"
                                  right: Literal[241,242] value=2 raw="2"
                    body[1]: TryStatement[244,320]
                      block: BlockStatement[247,283]
                        body[0]: ExpressionStatement[248,253]
                          expression: ThisExpression[248,252]
                        body[1]: ExpressionStatement[253,282]
                          expression: CallExpression[253,282]
                            callee: MemberExpression[253,264]
                              object: Identifier[253,259] name="events"
                              property: Identifier[260,264] name="push"
                            arguments: Literal[265,281] value="bad outer this" raw="\"bad outer this\""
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
                    body[2]: ReturnStatement[320,342]
                      argument: ObjectExpression[326,342]
                        properties: Property[327,341] kind="init"
                          key: Identifier[327,330] name="tag"
                          value: Literal[331,341] value="returned" raw="\"returned\""
          body[4]: VariableDeclaration[344,365] kind="let"
            declarations: VariableDeclarator[348,364]
              id: Identifier[348,354] name="result"
              init: NewExpression[355,364]
                callee: Identifier[359,364] name="Outer"
          body[5]: ExpressionStatement[365,389]
            expression: CallExpression[365,388]
              callee: MemberExpression[365,376]
                object: Identifier[365,371] name="events"
                property: Identifier[372,376] name="push"
              arguments: MemberExpression[377,387]
                object: Identifier[377,383] name="result"
                property: Identifier[384,387] name="tag"
          body[6]: ExpressionStatement[389,397]
            expression: CallExpression[389,396]
              callee: Identifier[389,394] name="later"
          body[7]: ExpressionStatement[397,426]
            expression: CallExpression[397,426]
              callee: MemberExpression[397,408]
                object: Identifier[397,404] name="console"
                property: Identifier[405,408] name="log"
              arguments: CallExpression[409,425]
                callee: MemberExpression[409,420]
                  object: Identifier[409,415] name="events"
                  property: Identifier[416,420] name="join"
                arguments: Literal[421,424] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [], later;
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
    class Outer extends Base {
      constructor() {
        later =
          () => {
            super();
            test() ? this.k = 1 : this.k = 2;
          };
        try {
          this;
          events.push("bad outer this");
        } catch (error) {
          events.push(error.name);
        }
        return { tag: "returned" };
      }
    }
    let result = new Outer;
    events.push(result.tag);
    later();
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[],later;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return true}class Outer extends Base{constructor(){later=()=>{super();test()?this.k=1:this.k=2};try{this;events.push("bad outer this")}catch(error){events.push(error.name)}return{tag:"returned"}}}let result=new Outer;events.push(result.tag);later();console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[],later;class Base{constructor(){events.push(`super`)}set k(value){events.push(`set:`+value)}}class Outer extends Base{constructor(){later=()=>{super(),events.push(`test`),this.k=1};try{this,events.push(`bad outer this`)}catch(error){events.push(error.name)}return{tag:`returned`}}}let result=new Outer;events.push(result.tag),later(),console.log(events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[],later;class Base{constructor(){events.push("super")}set k(value){events.push("set:"+value)}}function test(){events.push("test");return true}class Outer extends Base{constructor(){later=()=>{super();test()?this.k=1:this.k=2};try{this;events.push("bad outer this")}catch(error){events.push(error.name)}return{tag:"returned"}}}let result=new Outer;events.push(result.tag);later();console.log(events.join(","))})();

```
