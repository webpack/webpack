## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[32,35] .[35,36] name[36,40] ([40,41] string[41,47|42,46]="make" )[47,48] ;[48,49] return[50,56] [[57,58] num[58,59] ][59,60] ;[60,61] }[62,63] for[64,67] ([68,69] const[69,74] name[75,76] name[77,79] [[80,81] class[81,86] extends[87,94] name[95,101] {[102,103] name[104,115] ([115,116] )[116,117] {[118,119] const[120,125] name[126,131] =[132,133] name[134,138] ([138,139] )[139,140] ;[140,141] return[142,148] [[149,150] this[150,154] ,[154,155] ...[156,159] name[159,164] ][164,165] ;[165,166] }[167,168] }[169,170] ,[170,171] class[172,177] extends[178,185] name[186,192] {[193,194] name[195,206] ([206,207] )[207,208] {[209,210] const[211,216] name[217,222] =[223,224] name[225,229] ([229,230] )[230,231] ;[231,232] return[233,239] {[240,241] name[242,243] :[243,244] this[245,249] ,[249,250] ...[251,254] name[254,259] }[260,261] ;[261,262] }[263,264] }[265,266] ,[266,267] class[268,273] extends[274,281] name[282,288] {[289,290] name[291,302] ([302,303] )[303,304] {[305,306] const[307,312] name[313,317] =[318,319] name[320,324] ([324,325] )[325,326] ;[326,327] return[328,334] [[335,336] this[336,340] ,[340,341] name[342,346] ][346,347] ;[347,348] }[349,350] }[351,352] ][352,353] )[353,354] {[355,356] try[357,360] {[361,362] new[363,366] name[367,368] ([368,369] )[369,370] ;[370,371] }[372,373] catch[374,379] ([380,381] name[381,382] )[382,383] {[384,385] name[386,389] .[389,390] name[390,394] ([394,395] name[395,396] .[396,397] name[397,401] )[401,402] ;[402,403] }[404,405] }[406,407] name[408,415] .[415,416] name[416,419] ([419,420] name[420,423] .[423,424] name[424,428] ([428,429] )[429,430] )[430,431] ;[431,432] end=433
```

## parses: tree

```
Program[0,433] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,27] name="make"
    body: BlockStatement[30,63]
      body[0]: ExpressionStatement[32,49]
        expression: CallExpression[32,48]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,47] value="make" raw="\"make\""
      body[1]: ReturnStatement[50,61]
        argument: ArrayExpression[57,60]
          elements: Literal[58,59] value=1 raw="1"
  body[2]: ForOfStatement[64,407]
    left: VariableDeclaration[69,76] kind="const"
      declarations: VariableDeclarator[75,76]
        id: Identifier[75,76] name="C"
    right: ArrayExpression[80,353]
      elements[0]: ClassExpression[81,170]
        superClass: Identifier[95,101] name="Object"
        body: ClassBody[102,170]
          body: MethodDefinition[104,168] kind="constructor"
            key: Identifier[104,115] name="constructor"
            value: FunctionExpression[115,168]
              body: BlockStatement[118,168]
                body[0]: VariableDeclaration[120,141] kind="const"
                  declarations: VariableDeclarator[126,140]
                    id: Identifier[126,131] name="items"
                    init: CallExpression[134,140]
                      callee: Identifier[134,138] name="make"
                body[1]: ReturnStatement[142,166]
                  argument: ArrayExpression[149,165]
                    elements[0]: ThisExpression[150,154]
                    elements[1]: SpreadElement[156,164]
                      argument: Identifier[159,164] name="items"
      elements[1]: ClassExpression[172,266]
        superClass: Identifier[186,192] name="Object"
        body: ClassBody[193,266]
          body: MethodDefinition[195,264] kind="constructor"
            key: Identifier[195,206] name="constructor"
            value: FunctionExpression[206,264]
              body: BlockStatement[209,264]
                body[0]: VariableDeclaration[211,232] kind="const"
                  declarations: VariableDeclarator[217,231]
                    id: Identifier[217,222] name="items"
                    init: CallExpression[225,231]
                      callee: Identifier[225,229] name="make"
                body[1]: ReturnStatement[233,262]
                  argument: ObjectExpression[240,261]
                    properties[0]: Property[242,249] kind="init"
                      key: Identifier[242,243] name="a"
                      value: ThisExpression[245,249]
                    properties[1]: SpreadElement[251,259]
                      argument: Identifier[254,259] name="items"
      elements[2]: ClassExpression[268,352]
        superClass: Identifier[282,288] name="Object"
        body: ClassBody[289,352]
          body: MethodDefinition[291,350] kind="constructor"
            key: Identifier[291,302] name="constructor"
            value: FunctionExpression[302,350]
              body: BlockStatement[305,350]
                body[0]: VariableDeclaration[307,327] kind="const"
                  declarations: VariableDeclarator[313,326]
                    id: Identifier[313,317] name="item"
                    init: CallExpression[320,326]
                      callee: Identifier[320,324] name="make"
                body[1]: ReturnStatement[328,348]
                  argument: ArrayExpression[335,347]
                    elements[0]: ThisExpression[336,340]
                    elements[1]: Identifier[342,346] name="item"
    body: BlockStatement[355,407]
      body: TryStatement[357,405]
        block: BlockStatement[361,373]
          body: ExpressionStatement[363,371]
            expression: NewExpression[363,370]
              callee: Identifier[367,368] name="C"
        handler: CatchClause[374,405]
          param: Identifier[381,382] name="e"
          body: BlockStatement[384,405]
            body: ExpressionStatement[386,403]
              expression: CallExpression[386,402]
                callee: MemberExpression[386,394]
                  object: Identifier[386,389] name="log"
                  property: Identifier[390,394] name="push"
                arguments: MemberExpression[395,401]
                  object: Identifier[395,396] name="e"
                  property: Identifier[397,401] name="name"
  body[3]: ExpressionStatement[408,432]
    expression: CallExpression[408,431]
      callee: MemberExpression[408,419]
        object: Identifier[408,415] name="console"
        property: Identifier[416,419] name="log"
      arguments: CallExpression[420,430]
        callee: MemberExpression[420,428]
          object: Identifier[420,423] name="log"
          property: Identifier[424,428] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make() {
  log.push("make");
  return [1];
}
for (
  const C of [
    class extends Object {
      constructor() {
        const items = make();
        return [this, ...items];
      }
    },
    class extends Object {
      constructor() {
        const items = make();
        return { a: this, ...items };
      }
    },
    class extends Object {
      constructor() {
        const item = make();
        return [this, item];
      }
    }
  ]
) {
  try {
    new C();
  } catch (e) {
    log.push(e.name);
  }
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(){log.push("make");return[1]}for(const C of[class extends Object{constructor(){const items=make();return[this,...items]}},class extends Object{constructor(){const items=make();return{a:this,...items}}},class extends Object{constructor(){const item=make();return[this,item]}}]){try{new C}catch(e){log.push(e.name)}}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(){return log.push("make"),[1]}for(let C of[class extends Object{constructor(){let items=make();return[this,...items]}},class extends Object{constructor(){let items=make();return{a:this,...items}}},class extends Object{constructor(){let item=make();return[this,item]}}])try{new C}catch(e){log.push(e.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = []; function make() { log.push("make"); return [1]; } for (const C of [class extends Object { constructor() { const items = make(); return [this, ...items]; } }, class extends Object { constructor() { const items = make(); return { a: this, ...items }; } }, class extends Object { constructor() { const item = make(); return [this, item]; } }]) { try { new C(); } catch (e) { log.push(e.name); } } console.log(log.join());

```
