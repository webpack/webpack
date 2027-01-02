## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] )[23,24] {[25,26] name[28,31] name[32,37] =[38,39] string[40,46|41,45]="kept" ;[46,47] ([49,50] {[50,51] ...[52,55] function[55,63] ([64,65] )[65,66] {[67,68] name[69,74] =[75,76] string[77,83|78,82]="lost" ;[83,84] }[85,86] }[87,88] )[88,89] ;[89,90] return[92,98] name[99,104] ;[104,105] }[106,107] function[108,116] name[117,133] ([133,134] )[134,135] {[136,137] name[139,142] name[143,148] =[149,150] string[151,157|152,156]="kept" ;[157,158] ([160,161] {[161,162] ...[163,166] {[166,167] name[168,177] :[177,178] function[179,187] ([188,189] )[189,190] {[191,192] name[193,198] =[199,200] string[201,207|202,206]="lost" ;[207,208] }[209,210] }[211,212] }[213,214] )[214,215] ;[215,216] return[218,224] name[225,230] ;[230,231] }[232,233] function[234,242] name[243,254] ([254,255] name[255,258] )[258,259] {[260,261] name[263,266] name[267,272] =[273,274] string[275,283|276,282]="before" ;[283,284] const[286,291] name[292,298] =[299,300] ([301,302] )[302,303] =>[304,306] {[307,308] name[309,314] =[315,316] string[317,324|318,323]="after" ;[324,325] }[326,327] ;[327,328] ([330,331] {[331,332] ...[333,336] function[336,344] ([345,346] )[346,347] {[348,349] name[350,355] =[356,357] string[358,364|359,363]="lost" ;[364,365] }[366,367] }[368,369] )[369,370] ;[370,371] name[373,376] ([376,377] name[377,383] )[383,384] ;[384,385] return[387,393] name[394,399] ;[399,400] }[401,402] function[403,411] name[412,428] ([428,429] )[429,430] {[431,432] name[434,437] name[438,443] =[444,445] string[446,454|447,453]="before" ;[454,455] ([457,458] {[458,459] ...[460,463] ([463,464] ([464,465] )[465,466] =>[467,469] {[470,471] name[472,477] =[478,479] string[480,487|481,486]="after" ;[487,488] return[489,495] {[496,497] }[497,498] ;[498,499] }[500,501] )[501,502] ([502,503] )[503,504] }[505,506] )[506,507] ;[507,508] return[510,516] name[517,522] ;[522,523] }[524,525] name[526,533] .[533,534] name[534,539] =[540,541] name[542,548] =>[549,551] name[552,558] ([558,559] )[559,560] ;[560,561] name[562,569] .[569,570] name[570,573] ([573,574] name[574,587] ([587,588] )[588,589] ,[589,590] name[591,607] ([607,608] )[608,609] ,[609,610] name[611,622] ([622,623] name[623,630] .[630,631] name[631,636] )[636,637] ,[637,638] name[639,655] ([655,656] )[656,657] )[657,658] ;[658,659] end=660
```

## parses: tree

```
Program[0,660] sourceType="module"
  body[0]: FunctionDeclaration[0,107]
    id: Identifier[9,22] name="spreadClosure"
    body: BlockStatement[25,107]
      body[0]: VariableDeclaration[28,47] kind="let"
        declarations: VariableDeclarator[32,46]
          id: Identifier[32,37] name="value"
          init: Literal[40,46] value="kept" raw="\"kept\""
      body[1]: ExpressionStatement[49,90]
        expression: ObjectExpression[50,88]
          properties: SpreadElement[52,86]
            argument: FunctionExpression[55,86]
              body: BlockStatement[67,86]
                body: ExpressionStatement[69,84]
                  expression: AssignmentExpression[69,83] operator="="
                    left: Identifier[69,74] name="value"
                    right: Literal[77,83] value="lost" raw="\"lost\""
      body[2]: ReturnStatement[92,105]
        argument: Identifier[99,104] name="value"
  body[1]: FunctionDeclaration[108,233]
    id: Identifier[117,133] name="prototypeClosure"
    body: BlockStatement[136,233]
      body[0]: VariableDeclaration[139,158] kind="let"
        declarations: VariableDeclarator[143,157]
          id: Identifier[143,148] name="value"
          init: Literal[151,157] value="kept" raw="\"kept\""
      body[1]: ExpressionStatement[160,216]
        expression: ObjectExpression[161,214]
          properties: SpreadElement[163,212]
            argument: ObjectExpression[166,212]
              properties: Property[168,210] kind="init"
                key: Identifier[168,177] name="__proto__"
                value: FunctionExpression[179,210]
                  body: BlockStatement[191,210]
                    body: ExpressionStatement[193,208]
                      expression: AssignmentExpression[193,207] operator="="
                        left: Identifier[193,198] name="value"
                        right: Literal[201,207] value="lost" raw="\"lost\""
      body[2]: ReturnStatement[218,231]
        argument: Identifier[225,230] name="value"
  body[2]: FunctionDeclaration[234,402]
    id: Identifier[243,254] name="liveClosure"
    params: Identifier[255,258] name="run"
    body: BlockStatement[260,402]
      body[0]: VariableDeclaration[263,284] kind="let"
        declarations: VariableDeclarator[267,283]
          id: Identifier[267,272] name="value"
          init: Literal[275,283] value="before" raw="\"before\""
      body[1]: VariableDeclaration[286,328] kind="const"
        declarations: VariableDeclarator[292,327]
          id: Identifier[292,298] name="change"
          init: ArrowFunctionExpression[301,327]
            body: BlockStatement[307,327]
              body: ExpressionStatement[309,325]
                expression: AssignmentExpression[309,324] operator="="
                  left: Identifier[309,314] name="value"
                  right: Literal[317,324] value="after" raw="\"after\""
      body[2]: ExpressionStatement[330,371]
        expression: ObjectExpression[331,369]
          properties: SpreadElement[333,367]
            argument: FunctionExpression[336,367]
              body: BlockStatement[348,367]
                body: ExpressionStatement[350,365]
                  expression: AssignmentExpression[350,364] operator="="
                    left: Identifier[350,355] name="value"
                    right: Literal[358,364] value="lost" raw="\"lost\""
      body[3]: ExpressionStatement[373,385]
        expression: CallExpression[373,384]
          callee: Identifier[373,376] name="run"
          arguments: Identifier[377,383] name="change"
      body[4]: ReturnStatement[387,400]
        argument: Identifier[394,399] name="value"
  body[3]: FunctionDeclaration[403,525]
    id: Identifier[412,428] name="evaluatedClosure"
    body: BlockStatement[431,525]
      body[0]: VariableDeclaration[434,455] kind="let"
        declarations: VariableDeclarator[438,454]
          id: Identifier[438,443] name="value"
          init: Literal[446,454] value="before" raw="\"before\""
      body[1]: ExpressionStatement[457,508]
        expression: ObjectExpression[458,506]
          properties: SpreadElement[460,504]
            argument: CallExpression[463,504]
              callee: ArrowFunctionExpression[464,501]
                body: BlockStatement[470,501]
                  body[0]: ExpressionStatement[472,488]
                    expression: AssignmentExpression[472,487] operator="="
                      left: Identifier[472,477] name="value"
                      right: Literal[480,487] value="after" raw="\"after\""
                  body[1]: ReturnStatement[489,499]
                    argument: ObjectExpression[496,498]
      body[2]: ReturnStatement[510,523]
        argument: Identifier[517,522] name="value"
  body[4]: ExpressionStatement[526,561]
    expression: AssignmentExpression[526,560] operator="="
      left: MemberExpression[526,539]
        object: Identifier[526,533] name="console"
        property: Identifier[534,539] name="saved"
      right: ArrowFunctionExpression[542,560] expression
        params: Identifier[542,548] name="change"
        body: CallExpression[552,560]
          callee: Identifier[552,558] name="change"
  body[5]: ExpressionStatement[562,659]
    expression: CallExpression[562,658]
      callee: MemberExpression[562,573]
        object: Identifier[562,569] name="console"
        property: Identifier[570,573] name="log"
      arguments[0]: CallExpression[574,589]
        callee: Identifier[574,587] name="spreadClosure"
      arguments[1]: CallExpression[591,609]
        callee: Identifier[591,607] name="prototypeClosure"
      arguments[2]: CallExpression[611,637]
        callee: Identifier[611,622] name="liveClosure"
        arguments: MemberExpression[623,636]
          object: Identifier[623,630] name="console"
          property: Identifier[631,636] name="saved"
      arguments[3]: CallExpression[639,657]
        callee: Identifier[639,655] name="evaluatedClosure"
```

## prints {"mode":"beautify"}: code

```
function spreadClosure() {
  let value = "kept";
  (
    {
      ...function () {
        value = "lost";
      }
    }
  );
  return value;
}
function prototypeClosure() {
  let value = "kept";
  (
    {
      ...{
        __proto__: function () {
          value = "lost";
        },
      }
    }
  );
  return value;
}
function liveClosure(run) {
  let value = "before";
  const change = () => {
    value = "after";
  };
  (
    {
      ...function () {
        value = "lost";
      }
    }
  );
  run(change);
  return value;
}
function evaluatedClosure() {
  let value = "before";
  (
    {
      ...(
        () => {
          value = "after";
          return {};
        }
      )()
    }
  );
  return value;
}
console.saved = (change) => change();
console.log(
  spreadClosure(),
  prototypeClosure(),
  liveClosure(console.saved),
  evaluatedClosure()
);
```

## prints {"mode":"minify"}: code

```
function spreadClosure(){let value="kept";({...function(){value="lost"}});return value}function prototypeClosure(){let value="kept";({...{__proto__:function(){value="lost"}}});return value}function liveClosure(run){let value="before";const change=()=>{value="after"};({...function(){value="lost"}});run(change);return value}function evaluatedClosure(){let value="before";({...(()=>{value="after";return{}})()});return value}console.saved=change=>change();console.log(spreadClosure(),prototypeClosure(),liveClosure(console.saved),evaluatedClosure());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function spreadClosure(){return"kept"}function prototypeClosure(){return"kept"}function liveClosure(run){let value="before";return run(()=>{value="after"}),value}function evaluatedClosure(){let value="before";return{...(value="after",{})},value}console.saved=change=>change(),console.log(spreadClosure(),prototypeClosure(),liveClosure(console.saved),evaluatedClosure());
```

## prints {"mode":"copy"}: code

```
function spreadClosure() {
	let value = "kept";
	({ ...function () { value = "lost"; } });
	return value;
}
function prototypeClosure() {
	let value = "kept";
	({ ...{ __proto__: function () { value = "lost"; } } });
	return value;
}
function liveClosure(run) {
	let value = "before";
	const change = () => { value = "after"; };
	({ ...function () { value = "lost"; } });
	run(change);
	return value;
}
function evaluatedClosure() {
	let value = "before";
	({ ...(() => { value = "after"; return {}; })() });
	return value;
}
console.saved = change => change();
console.log(spreadClosure(), prototypeClosure(), liveClosure(console.saved), evaluatedClosure());

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
console.saved=change=>change(),console.log("kept","kept",function(run){let value="before";return run(()=>{value="after"}),value}(console.saved),function(){let value="before";return{...(value="after",{})},value}());
```
