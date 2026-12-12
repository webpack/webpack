## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,22] =[23,24] [[25,26] ][26,27] ;[27,28] function[29,37] name[38,44] ([44,45] )[45,46] {[47,48] name[50,53] .[53,54] name[54,58] ([58,59] string[59,67|60,66]="effect" )[67,68] ;[68,69] return[71,77] num[78,79] ;[79,80] }[81,82] function[83,91] name[92,96] ([96,97] )[97,98] {[99,100] name[102,105] .[105,106] name[106,110] ([110,111] string[111,117|112,116]="step" )[117,118] ;[118,119] if[121,123] ([124,125] ++/--[125,127] name[127,132] </>/<=/>=[133,134] num[135,136] )[136,137] throw[138,143] new[144,147] name[148,153] ([153,154] string[154,160|155,159]="stop" )[160,161] ;[161,162] }[163,164] try[165,168] {[169,170] while[172,177] ([178,179] ([179,180] name[180,186] ([186,187] )[187,188] ,[188,189] num[190,191] )[191,192] &&[193,195] num[196,197] )[197,198] name[199,203] ([203,204] )[204,205] ;[205,206] }[207,208] catch[209,214] ([215,216] name[216,221] )[221,222] {[223,224] }[224,225] name[226,231] =[232,233] num[234,235] ;[235,236] try[237,240] {[241,242] do[244,246] name[247,251] ([251,252] )[252,253] ;[253,254] while[256,261] ([262,263] ([263,264] name[264,270] ([270,271] )[271,272] ,[272,273] num[274,275] )[275,276] &&[277,279] !/~[280,281] num[281,282] )[282,283] ;[283,284] }[285,286] catch[287,292] ([293,294] name[294,299] )[299,300] {[301,302] }[302,303] name[304,307] .[307,308] name[308,312] ([312,313] !/~[313,314] ([314,315] ([315,316] name[316,322] ([322,323] )[323,324] ,[324,325] num[326,327] )[327,328] &&[329,331] num[332,333] )[333,334] )[334,335] ;[335,336] name[337,340] .[340,341] name[341,345] ([345,346] ([346,347] name[347,353] ([353,354] )[354,355] ,[355,356] num[357,358] )[358,359] ||[360,362] num[363,364] ?[365,366] string[367,372|368,371]="yes" :[373,374] string[375,379|376,378]="no" )[379,380] ;[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,397] .[397,398] name[398,402] ([402,403] )[403,404] )[404,405] ;[405,406] end=407
```

## parses: tree

```
Program[0,407] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: VariableDeclaration[15,28] kind="var"
    declarations: VariableDeclarator[19,27]
      id: Identifier[19,22] name="log"
      init: ArrayExpression[25,27]
  body[2]: FunctionDeclaration[29,82]
    id: Identifier[38,44] name="effect"
    body: BlockStatement[47,82]
      body[0]: ExpressionStatement[50,69]
        expression: CallExpression[50,68]
          callee: MemberExpression[50,58]
            object: Identifier[50,53] name="log"
            property: Identifier[54,58] name="push"
          arguments: Literal[59,67] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[71,80]
        argument: Literal[78,79] value=0 raw="0"
  body[3]: FunctionDeclaration[83,164]
    id: Identifier[92,96] name="step"
    body: BlockStatement[99,164]
      body[0]: ExpressionStatement[102,119]
        expression: CallExpression[102,118]
          callee: MemberExpression[102,110]
            object: Identifier[102,105] name="log"
            property: Identifier[106,110] name="push"
          arguments: Literal[111,117] value="step" raw="\"step\""
      body[1]: IfStatement[121,162]
        test: BinaryExpression[125,136] operator=">"
          left: UpdateExpression[125,132] prefix operator="++"
            argument: Identifier[127,132] name="count"
          right: Literal[135,136] value=2 raw="2"
        consequent: ThrowStatement[138,162]
          argument: NewExpression[144,161]
            callee: Identifier[148,153] name="Error"
            arguments: Literal[154,160] value="stop" raw="\"stop\""
  body[4]: TryStatement[165,225]
    block: BlockStatement[169,208]
      body: WhileStatement[172,206]
        test: LogicalExpression[179,197] operator="&&"
          left: SequenceExpression[180,191]
            expressions[0]: CallExpression[180,188]
              callee: Identifier[180,186] name="effect"
            expressions[1]: Literal[190,191] value=1 raw="1"
          right: Literal[196,197] value=1 raw="1"
        body: ExpressionStatement[199,206]
          expression: CallExpression[199,205]
            callee: Identifier[199,203] name="step"
    handler: CatchClause[209,225]
      param: Identifier[216,221] name="error"
      body: BlockStatement[223,225]
  body[5]: ExpressionStatement[226,236]
    expression: AssignmentExpression[226,235] operator="="
      left: Identifier[226,231] name="count"
      right: Literal[234,235] value=0 raw="0"
  body[6]: TryStatement[237,303]
    block: BlockStatement[241,286]
      body: DoWhileStatement[244,284]
        body: ExpressionStatement[247,254]
          expression: CallExpression[247,253]
            callee: Identifier[247,251] name="step"
        test: LogicalExpression[263,282] operator="&&"
          left: SequenceExpression[264,275]
            expressions[0]: CallExpression[264,272]
              callee: Identifier[264,270] name="effect"
            expressions[1]: Literal[274,275] value=1 raw="1"
          right: UnaryExpression[280,282] prefix operator="!"
            argument: Literal[281,282] value=0 raw="0"
    handler: CatchClause[287,303]
      param: Identifier[294,299] name="error"
      body: BlockStatement[301,303]
  body[7]: ExpressionStatement[304,336]
    expression: CallExpression[304,335]
      callee: MemberExpression[304,312]
        object: Identifier[304,307] name="log"
        property: Identifier[308,312] name="push"
      arguments: UnaryExpression[313,334] prefix operator="!"
        argument: LogicalExpression[315,333] operator="&&"
          left: SequenceExpression[316,327]
            expressions[0]: CallExpression[316,324]
              callee: Identifier[316,322] name="effect"
            expressions[1]: Literal[326,327] value=1 raw="1"
          right: Literal[332,333] value=1 raw="1"
  body[8]: ExpressionStatement[337,381]
    expression: CallExpression[337,380]
      callee: MemberExpression[337,345]
        object: Identifier[337,340] name="log"
        property: Identifier[341,345] name="push"
      arguments: ConditionalExpression[346,379]
        test: LogicalExpression[346,364] operator="||"
          left: SequenceExpression[347,358]
            expressions[0]: CallExpression[347,355]
              callee: Identifier[347,353] name="effect"
            expressions[1]: Literal[357,358] value=0 raw="0"
          right: Literal[363,364] value=0 raw="0"
        consequent: Literal[367,372] value="yes" raw="\"yes\""
        alternate: Literal[375,379] value="no" raw="\"no\""
  body[9]: ExpressionStatement[382,406]
    expression: CallExpression[382,405]
      callee: MemberExpression[382,393]
        object: Identifier[382,389] name="console"
        property: Identifier[390,393] name="log"
      arguments: CallExpression[394,404]
        callee: MemberExpression[394,402]
          object: Identifier[394,397] name="log"
          property: Identifier[398,402] name="join"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
var log = [];
function effect() {
  log.push("effect");
  return 0;
}
function step() {
  log.push("step");
  if (++count > 2) throw new Error("stop");
}
try {
  while ((effect(), 1) && 1) step();
} catch (error) {}
count = 0;
try {
  do {
    step();
  } while ((effect(), 1) && !0);
} catch (error) {}
log.push(!((effect(), 1) && 1));
log.push((effect(), 0) || 0 ? "yes" : "no");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var count=0;var log=[];function effect(){log.push("effect");return 0}function step(){log.push("step");if(++count>2)throw new Error("stop")}try{while((effect(),1)&&1)step()}catch(error){}count=0;try{do{step()}while((effect(),1)&&!0)}catch(error){}log.push(!((effect(),1)&&1));log.push((effect(),0)||0?"yes":"no");console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=0,o=[];function t(){return o.push("effect"),0}function c(){o.push("step");if(++e>2)throw Error("stop")}try{for(;t(),1;)c()}catch(e){}e=0;try{do{c()}while(t(),1)}catch(e){}o.push(!(t(),1)),o.push((t(),"no")),console.log(o.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0,log=[];function effect(){return log.push("effect"),0}function step(){log.push("step");if(++count>2)throw Error("stop")}try{for(;effect(),1;)step()}catch(error){}count=0;try{do{step()}while(effect(),1)}catch(error){}log.push(!(effect(),1)),log.push((effect(),"no")),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var count = 0;
var log = [];
function effect() {
	log.push("effect");
	return 0;
}
function step() {
	log.push("step");
	if (++count > 2) throw new Error("stop");
}
try {
	while ((effect(), 1) && 1) step();
} catch (error) {}
count = 0;
try {
	do step();
	while ((effect(), 1) && !0);
} catch (error) {}
log.push(!((effect(), 1) && 1));
log.push((effect(), 0) || 0 ? "yes" : "no");
console.log(log.join());

```
