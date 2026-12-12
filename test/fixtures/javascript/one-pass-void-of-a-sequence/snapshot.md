## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,28] ([28,29] name[29,33] )[33,34] {[35,36] name[38,43] .[43,44] name[44,48] ([48,49] name[49,53] )[53,54] ;[54,55] return[57,63] name[64,68] ;[68,69] }[70,71] var[72,75] name[76,77] =[78,79] {[80,81] name[82,83] :[83,84] num[85,86] }[87,88] ;[88,89] var[90,93] name[94,99] =[100,101] void[102,106] ([107,108] name[108,111] ([111,112] string[112,119|113,118]="plain" )[119,120] ,[120,121] num[122,123] )[123,124] ;[124,125] var[126,129] name[130,137] =[138,139] typeof[140,146] void[147,151] ([152,153] name[153,154] &&[155,157] name[158,159] .[159,160] name[160,161] ,[161,162] num[163,164] )[164,165] ;[165,166] var[167,170] name[171,175] =[176,177] void[178,182] ([183,184] name[184,187] ([187,188] string[188,195|189,194]="first" )[195,196] ,[196,197] name[198,201] ([201,202] string[202,210|203,209]="second" )[210,211] ,[211,212] string[213,219|214,218]="last" )[219,220] ;[220,221] var[222,225] name[226,234] =[235,236] void[237,241] ([242,243] name[243,244] =[245,246] name[247,250] ([250,251] string[251,261|252,260]="assigned" )[261,262] ,[262,263] num[264,265] )[265,266] ;[266,267] var[268,271] name[272,278] =[279,280] void[281,285] ([286,287] name[287,290] ([290,291] string[291,297|292,296]="test" )[297,298] ?[299,300] num[301,302] :[303,304] name[305,308] ([308,309] string[309,316|310,315]="other" )[316,317] ,[317,318] null[319,323] )[323,324] ;[324,325] function[326,334] *[334,335] name[336,344] ([344,345] )[345,346] {[347,348] name[350,355] .[355,356] name[356,360] ([360,361] void[361,365] ([366,367] name[367,372] num[373,374] ,[374,375] num[376,377] )[377,378] )[378,379] ;[379,380] }[381,382] var[383,386] name[387,395] =[396,397] name[398,406] ([406,407] )[407,408] ;[408,409] name[410,418] .[418,419] name[419,423] ([423,424] )[424,425] ;[425,426] name[427,435] .[435,436] name[436,440] ([440,441] string[441,447|442,446]="sent" )[447,448] ;[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,467] ,[467,468] name[469,476] ,[476,477] name[478,482] ,[482,483] name[484,492] ,[492,493] name[494,495] ,[495,496] name[497,503] ,[503,504] name[505,510] )[510,511] ;[511,512] end=513
```

## parses: tree

```
Program[0,513] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,71]
    id: Identifier[25,28] name="run"
    params: Identifier[29,33] name="name"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,55]
        expression: CallExpression[38,54]
          callee: MemberExpression[38,48]
            object: Identifier[38,43] name="calls"
            property: Identifier[44,48] name="push"
          arguments: Identifier[49,53] name="name"
      body[1]: ReturnStatement[57,69]
        argument: Identifier[64,68] name="name"
  body[2]: VariableDeclaration[72,89] kind="var"
    declarations: VariableDeclarator[76,88]
      id: Identifier[76,77] name="a"
      init: ObjectExpression[80,88]
        properties: Property[82,86] kind="init"
          key: Identifier[82,83] name="b"
          value: Literal[85,86] value=1 raw="1"
  body[3]: VariableDeclaration[90,125] kind="var"
    declarations: VariableDeclarator[94,124]
      id: Identifier[94,99] name="plain"
      init: UnaryExpression[102,124] prefix operator="void"
        argument: SequenceExpression[108,123]
          expressions[0]: CallExpression[108,120]
            callee: Identifier[108,111] name="run"
            arguments: Literal[112,119] value="plain" raw="\"plain\""
          expressions[1]: Literal[122,123] value=0 raw="0"
  body[4]: VariableDeclaration[126,166] kind="var"
    declarations: VariableDeclarator[130,165]
      id: Identifier[130,137] name="guarded"
      init: UnaryExpression[140,165] prefix operator="typeof"
        argument: UnaryExpression[147,165] prefix operator="void"
          argument: SequenceExpression[153,164]
            expressions[0]: LogicalExpression[153,161] operator="&&"
              left: Identifier[153,154] name="a"
              right: MemberExpression[158,161]
                object: Identifier[158,159] name="a"
                property: Identifier[160,161] name="b"
            expressions[1]: Literal[163,164] value=0 raw="0"
  body[5]: VariableDeclaration[167,221] kind="var"
    declarations: VariableDeclarator[171,220]
      id: Identifier[171,175] name="many"
      init: UnaryExpression[178,220] prefix operator="void"
        argument: SequenceExpression[184,219]
          expressions[0]: CallExpression[184,196]
            callee: Identifier[184,187] name="run"
            arguments: Literal[188,195] value="first" raw="\"first\""
          expressions[1]: CallExpression[198,211]
            callee: Identifier[198,201] name="run"
            arguments: Literal[202,210] value="second" raw="\"second\""
          expressions[2]: Literal[213,219] value="last" raw="\"last\""
  body[6]: VariableDeclaration[222,267] kind="var"
    declarations: VariableDeclarator[226,266]
      id: Identifier[226,234] name="assigned"
      init: UnaryExpression[237,266] prefix operator="void"
        argument: SequenceExpression[243,265]
          expressions[0]: AssignmentExpression[243,262] operator="="
            left: Identifier[243,244] name="a"
            right: CallExpression[247,262]
              callee: Identifier[247,250] name="run"
              arguments: Literal[251,261] value="assigned" raw="\"assigned\""
          expressions[1]: Literal[264,265] value=1 raw="1"
  body[7]: VariableDeclaration[268,325] kind="var"
    declarations: VariableDeclarator[272,324]
      id: Identifier[272,278] name="chosen"
      init: UnaryExpression[281,324] prefix operator="void"
        argument: SequenceExpression[287,323]
          expressions[0]: ConditionalExpression[287,317]
            test: CallExpression[287,298]
              callee: Identifier[287,290] name="run"
              arguments: Literal[291,297] value="test" raw="\"test\""
            consequent: Literal[301,302] value=1 raw="1"
            alternate: CallExpression[305,317]
              callee: Identifier[305,308] name="run"
              arguments: Literal[309,316] value="other" raw="\"other\""
          expressions[1]: Literal[319,323] raw="null"
  body[8]: FunctionDeclaration[326,382] generator
    id: Identifier[336,344] name="generate"
    body: BlockStatement[347,382]
      body: ExpressionStatement[350,380]
        expression: CallExpression[350,379]
          callee: MemberExpression[350,360]
            object: Identifier[350,355] name="calls"
            property: Identifier[356,360] name="push"
          arguments: UnaryExpression[361,378] prefix operator="void"
            argument: SequenceExpression[367,377]
              expressions[0]: YieldExpression[367,374]
                argument: Literal[373,374] value=1 raw="1"
              expressions[1]: Literal[376,377] value=2 raw="2"
  body[9]: VariableDeclaration[383,409] kind="var"
    declarations: VariableDeclarator[387,408]
      id: Identifier[387,395] name="iterator"
      init: CallExpression[398,408]
        callee: Identifier[398,406] name="generate"
  body[10]: ExpressionStatement[410,426]
    expression: CallExpression[410,425]
      callee: MemberExpression[410,423]
        object: Identifier[410,418] name="iterator"
        property: Identifier[419,423] name="next"
  body[11]: ExpressionStatement[427,449]
    expression: CallExpression[427,448]
      callee: MemberExpression[427,440]
        object: Identifier[427,435] name="iterator"
        property: Identifier[436,440] name="next"
      arguments: Literal[441,447] value="sent" raw="\"sent\""
  body[12]: ExpressionStatement[450,512]
    expression: CallExpression[450,511]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments[0]: Identifier[462,467] name="plain"
      arguments[1]: Identifier[469,476] name="guarded"
      arguments[2]: Identifier[478,482] name="many"
      arguments[3]: Identifier[484,492] name="assigned"
      arguments[4]: Identifier[494,495] name="a"
      arguments[5]: Identifier[497,503] name="chosen"
      arguments[6]: Identifier[505,510] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
function run(name) {
  calls.push(name);
  return name;
}
var a = { b: 1 };
var plain = void (run("plain"), 0);
var guarded = typeof void (a && a.b, 0);
var many = void (run("first"), run("second"), "last");
var assigned = void (a = run("assigned"), 1);
var chosen = void (run("test") ? 1 : run("other"), null);
function* generate() {
  calls.push(void (yield 1, 2));
}
var iterator = generate();
iterator.next();
iterator.next("sent");
console.log(plain, guarded, many, assigned, a, chosen, calls);
```

## prints {"mode":"minify"}: code

```
var calls=[];function run(name){calls.push(name);return name}var a={b:1};var plain=void(run("plain"),0);var guarded=typeof void(a&&a.b,0);var many=void(run("first"),run("second"),"last");var assigned=void(a=run("assigned"),1);var chosen=void(run("test")?1:run("other"),null);function*generate(){calls.push(void(yield 1,2))}var iterator=generate();iterator.next();iterator.next("sent");console.log(plain,guarded,many,assigned,a,chosen,calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=[];function run(name){return calls.push(name),name}var a={b:1},plain=void run("plain"),guarded=typeof void(a&&a.b),many=void(run("first"),run("second")),assigned=void(a=run("assigned")),chosen=void(run("test")||run("other"));function*generate(){calls.push(void(yield 1))}var iterator=generate();iterator.next(),iterator.next("sent"),console.log(plain,guarded,many,assigned,a,chosen,calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=[];function run(a){return calls.push(a),a}var a={b:1},plain=void run("plain"),guarded=typeof void(a&&a.b),many=void(run("first"),run("second")),assigned=void(a=run("assigned")),chosen=void(run("test")||run("other"));function*generate(){calls.push(void(yield 1))}var iterator=generate();iterator.next(),iterator.next("sent"),console.log(plain,guarded,many,assigned,a,chosen,calls);
```

## prints {"mode":"copy"}: code

```
var calls = [];
function run(name) {
	calls.push(name);
	return name;
}
var a = { b: 1 };
var plain = void (run("plain"), 0);
var guarded = typeof void (a && a.b, 0);
var many = void (run("first"), run("second"), "last");
var assigned = void (a = run("assigned"), 1);
var chosen = void (run("test") ? 1 : run("other"), null);
function* generate() {
	calls.push(void (yield 1, 2));
}
var iterator = generate();
iterator.next();
iterator.next("sent");
console.log(plain, guarded, many, assigned, a, chosen, calls);

```
