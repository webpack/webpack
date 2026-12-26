## tokenizes: tokens

```
comment[0,73|2,73|0,2]// const[74,79] name[80,85] =[86,87] [[88,89] ][89,90] ;[90,91] const[92,97] name[98,104] =[105,106] {[107,108] name[109,112] :[112,113] ([114,115] )[115,116] =>[117,119] name[120,125] .[125,126] name[126,130] ([130,131] string[131,140|132,139]="renamed" )[140,141] }[142,143] ;[143,144] name[145,151] [[151,152] string[152,157|153,156]="run" ][157,158] =[159,160] ([161,162] )[162,163] =>[164,166] name[167,172] .[172,173] name[173,177] ([177,178] string[178,186|179,185]="quoted" )[186,187] ;[187,188] const[189,194] name[195,199] =[200,201] ([202,203] name[203,209] )[209,210] =>[211,213] ([214,215] name[215,221] ?[222,223] name[224,230] [[230,231] string[231,236|232,235]="run" ][236,237] ([237,238] )[238,239] :[240,241] name[242,248] .[248,249] name[249,252] ([252,253] )[253,254] )[254,255] ;[255,256] name[257,261] ([261,262] true[262,266] )[266,267] ;[267,268] name[269,273] ([273,274] false[274,279] )[279,280] ;[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,299] .[299,300] name[300,304] ([304,305] )[305,306] )[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: VariableDeclaration[74,91] kind="const"
    declarations: VariableDeclarator[80,90]
      id: Identifier[80,85] name="calls"
      init: ArrayExpression[88,90]
  body[1]: VariableDeclaration[92,144] kind="const"
    declarations: VariableDeclarator[98,143]
      id: Identifier[98,104] name="holder"
      init: ObjectExpression[107,143]
        properties: Property[109,141] kind="init"
          key: Identifier[109,112] name="run"
          value: ArrowFunctionExpression[114,141] expression
            body: CallExpression[120,141]
              callee: MemberExpression[120,130]
                object: Identifier[120,125] name="calls"
                property: Identifier[126,130] name="push"
              arguments: Literal[131,140] value="renamed" raw="\"renamed\""
  body[2]: ExpressionStatement[145,188]
    expression: AssignmentExpression[145,187] operator="="
      left: MemberExpression[145,158] computed
        object: Identifier[145,151] name="holder"
        property: Literal[152,157] value="run" raw="\"run\""
      right: ArrowFunctionExpression[161,187] expression
        body: CallExpression[167,187]
          callee: MemberExpression[167,177]
            object: Identifier[167,172] name="calls"
            property: Identifier[173,177] name="push"
          arguments: Literal[178,186] value="quoted" raw="\"quoted\""
  body[3]: VariableDeclaration[189,256] kind="const"
    declarations: VariableDeclarator[195,255]
      id: Identifier[195,199] name="pick"
      init: ArrowFunctionExpression[202,255] expression
        params: Identifier[203,209] name="quoted"
        body: ConditionalExpression[215,254]
          test: Identifier[215,221] name="quoted"
          consequent: CallExpression[224,239]
            callee: MemberExpression[224,237] computed
              object: Identifier[224,230] name="holder"
              property: Literal[231,236] value="run" raw="\"run\""
          alternate: CallExpression[242,254]
            callee: MemberExpression[242,252]
              object: Identifier[242,248] name="holder"
              property: Identifier[249,252] name="run"
  body[4]: ExpressionStatement[257,268]
    expression: CallExpression[257,267]
      callee: Identifier[257,261] name="pick"
      arguments: Literal[262,266] value=true raw="true"
  body[5]: ExpressionStatement[269,281]
    expression: CallExpression[269,280]
      callee: Identifier[269,273] name="pick"
      arguments: Literal[274,279] value=false raw="false"
  body[6]: ExpressionStatement[282,308]
    expression: CallExpression[282,307]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments: CallExpression[294,306]
        callee: MemberExpression[294,304]
          object: Identifier[294,299] name="calls"
          property: Identifier[300,304] name="join"
```

## prints {"mode":"beautify"}: code

```
const calls = [];
const holder = { run: () => calls.push("renamed") };
holder["run"] = () => calls.push("quoted");
const pick = (quoted) => quoted ? holder["run"]() : holder.run();
pick(true);
pick(false);
console.log(calls.join());
```

## prints {"mode":"minify"}: code

```
const calls=[];const holder={run:()=>calls.push("renamed")};holder["run"]=()=>calls.push("quoted");const pick=quoted=>quoted?holder["run"]():holder.run();pick(true);pick(false);console.log(calls.join());
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","debug":true}}}: code

```
const calls=[],holder={run:()=>calls.push("renamed")};holder.run=()=>calls.push("quoted");const pick=l=>l?holder.run():holder.run();pick(!0),pick(!1),console.log(calls.join());
```

## prints {"mode":"copy"}: code

```
// Mangling renames the property not quoted, so the two calls stay apart.
const calls = [];
const holder = { run: () => calls.push("renamed") };
holder["run"] = () => calls.push("quoted");
const pick = (quoted) => (quoted ? holder["run"]() : holder.run());
pick(true);
pick(false);
console.log(calls.join());

```
