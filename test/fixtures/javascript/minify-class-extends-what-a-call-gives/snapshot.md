## tokenizes: tokens

```
comment[0,70|2,70|0,2]// const[71,76] name[77,84] =[85,86] ([87,88] name[88,91] )[91,92] =>[93,95] {[96,97] try[99,102] {[103,104] name[107,110] ([110,111] )[111,112] ;[112,113] }[115,116] catch[117,122] ([123,124] name[124,129] )[129,130] {[131,132] name[135,138] ([138,139] name[139,144] .[144,145] name[145,149] )[149,150] ;[150,151] }[153,154] }[155,156] ;[156,157] class[158,163] name[164,169] {[170,171] name[173,176] ([176,177] )[177,178] {[179,180] ;[183,184] ;[187,188] }[190,191] }[192,193] const[194,199] name[200,204] =[205,206] name[207,210] ;[210,211] name[212,215] ([215,216] num[216,217] ,[217,218] new[219,222] name[223,228] ([228,229] )[229,230] .[230,231] name[231,234] ([234,235] )[235,236] ,[236,237] num[238,239] )[239,240] ;[240,241] class[242,247] name[248,256] {[257,258] name[260,265] ([265,266] )[266,267] {[268,269] return[272,278] name[279,282] ([282,283] string[283,289|284,288]="kept" )[289,290] ;[290,291] }[293,294] }[295,296] name[297,300] comment[301,312|303,310|301,303]/* ([312,313] new[313,316] name[317,325] ([325,326] )[326,327] .[327,328] name[328,333] ([333,334] )[334,335] ,[335,336] name[337,341] ==/!=/===/!==[342,345] name[346,349] )[349,350] ;[350,351] function[352,360] name[361,366] ([366,367] )[367,368] {[369,370] name[372,375] name[376,381] =[382,383] name[384,387] ([387,388] string[388,395|389,394]="value" )[395,396] ;[396,397] return[399,405] [[406,407] class[410,415] {[416,417] name[421,427] name[428,432] =[433,434] name[435,440] ([440,441] string[441,449|442,448]="static" )[449,450] ;[450,451] }[454,455] ,[455,456] name[459,464] ][466,467] ;[467,468] }[469,470] name[471,476] ([476,477] )[477,478] ;[478,479] name[480,487] ([487,488] ([488,489] )[489,490] =>[491,493] {[494,495] class[497,502] name[503,509] extends[510,517] ([518,519] ([519,520] )[520,521] =>[522,524] num[525,526] )[526,527] ([527,528] )[528,529] {[530,531] }[531,532] }[533,534] )[534,535] ;[535,536] name[537,544] ([544,545] ([545,546] )[546,547] =>[548,550] {[551,552] class[554,559] name[560,566] extends[567,574] [[575,576] name[576,579] ][579,580] {[581,582] }[582,583] }[584,585] )[585,586] ;[586,587] function[588,596] name[597,610] ([610,611] )[611,612] {[613,614] name[616,619] name[620,625] =[626,627] name[628,631] ;[631,632] return[634,640] [[641,642] class[645,650] {[651,652] name[656,662] name[663,667] =[668,669] name[670,675] ([675,676] )[676,677] ;[677,678] }[681,682] ,[682,683] name[686,691] ][693,694] ;[694,695] }[696,697] name[698,711] ([711,712] )[712,713] ;[713,714] end=715
```

## parses: tree

```
Program[0,715] sourceType="module"
  body[0]: VariableDeclaration[71,157] kind="const"
    declarations: VariableDeclarator[77,156]
      id: Identifier[77,84] name="attempt"
      init: ArrowFunctionExpression[87,156]
        params: Identifier[88,91] name="run"
        body: BlockStatement[96,156]
          body: TryStatement[99,154]
            block: BlockStatement[103,116]
              body: ExpressionStatement[107,113]
                expression: CallExpression[107,112]
                  callee: Identifier[107,110] name="run"
            handler: CatchClause[117,154]
              param: Identifier[124,129] name="error"
              body: BlockStatement[131,154]
                body: ExpressionStatement[135,151]
                  expression: CallExpression[135,150]
                    callee: Identifier[135,138] name="say"
                    arguments: MemberExpression[139,149]
                      object: Identifier[139,144] name="error"
                      property: Identifier[145,149] name="name"
  body[1]: ClassDeclaration[158,193]
    id: Identifier[164,169] name="Alpha"
    body: ClassBody[170,193]
      body: MethodDefinition[173,191] kind="method"
        key: Identifier[173,176] name="num"
        value: FunctionExpression[176,191]
          body: BlockStatement[179,191]
            body[0]: EmptyStatement[183,184]
            body[1]: EmptyStatement[187,188]
  body[2]: VariableDeclaration[194,211] kind="const"
    declarations: VariableDeclarator[200,210]
      id: Identifier[200,204] name="word"
      init: Identifier[207,210] name="say"
  body[3]: ExpressionStatement[212,241]
    expression: CallExpression[212,240]
      callee: Identifier[212,215] name="say"
      arguments[0]: Literal[216,217] value=1 raw="1"
      arguments[1]: CallExpression[219,236]
        callee: MemberExpression[219,234]
          object: NewExpression[219,230]
            callee: Identifier[223,228] name="Alpha"
          property: Identifier[231,234] name="num"
      arguments[2]: Literal[238,239] value=2 raw="2"
  body[4]: ClassDeclaration[242,296]
    id: Identifier[248,256] name="Retained"
    body: ClassBody[257,296]
      body: MethodDefinition[260,294] kind="method"
        key: Identifier[260,265] name="value"
        value: FunctionExpression[265,294]
          body: BlockStatement[268,294]
            body: ReturnStatement[272,291]
              argument: CallExpression[279,290]
                callee: Identifier[279,282] name="say"
                arguments: Literal[283,289] value="kept" raw="\"kept\""
  body[5]: ExpressionStatement[297,351]
    expression: CallExpression[297,350]
      callee: Identifier[297,300] name="say"
      arguments[0]: CallExpression[313,335]
        callee: MemberExpression[313,333]
          object: NewExpression[313,327]
            callee: Identifier[317,325] name="Retained"
          property: Identifier[328,333] name="value"
      arguments[1]: BinaryExpression[337,349] operator="==="
        left: Identifier[337,341] name="word"
        right: Identifier[346,349] name="say"
  body[6]: FunctionDeclaration[352,470]
    id: Identifier[361,366] name="build"
    body: BlockStatement[369,470]
      body[0]: VariableDeclaration[372,397] kind="let"
        declarations: VariableDeclarator[376,396]
          id: Identifier[376,381] name="value"
          init: CallExpression[384,396]
            callee: Identifier[384,387] name="say"
            arguments: Literal[388,395] value="value" raw="\"value\""
      body[1]: ReturnStatement[399,468]
        argument: ArrayExpression[406,467]
          elements[0]: ClassExpression[410,455]
            body: ClassBody[416,455]
              body: PropertyDefinition[421,451] static
                key: Identifier[428,432] name="made"
                value: CallExpression[435,450]
                  callee: Identifier[435,440] name="given"
                  arguments: Literal[441,449] value="static" raw="\"static\""
          elements[1]: Identifier[459,464] name="value"
  body[7]: ExpressionStatement[471,479]
    expression: CallExpression[471,478]
      callee: Identifier[471,476] name="build"
  body[8]: ExpressionStatement[480,536]
    expression: CallExpression[480,535]
      callee: Identifier[480,487] name="attempt"
      arguments: ArrowFunctionExpression[488,534]
        body: BlockStatement[494,534]
          body: ClassDeclaration[497,532]
            id: Identifier[503,509] name="Unread"
            superClass: CallExpression[518,529]
              callee: ArrowFunctionExpression[519,526] expression
                body: Literal[525,526] value=1 raw="1"
            body: ClassBody[530,532]
  body[9]: ExpressionStatement[537,587]
    expression: CallExpression[537,586]
      callee: Identifier[537,544] name="attempt"
      arguments: ArrowFunctionExpression[545,585]
        body: BlockStatement[551,585]
          body: ClassDeclaration[554,583]
            id: Identifier[560,566] name="Unread"
            superClass: ArrayExpression[575,580]
              elements: Identifier[576,579] name="say"
            body: ClassBody[581,583]
  body[10]: FunctionDeclaration[588,697]
    id: Identifier[597,610] name="buildsNothing"
    body: BlockStatement[613,697]
      body[0]: VariableDeclaration[616,632] kind="let"
        declarations: VariableDeclarator[620,631]
          id: Identifier[620,625] name="value"
          init: Identifier[628,631] name="say"
      body[1]: ReturnStatement[634,695]
        argument: ArrayExpression[641,694]
          elements[0]: ClassExpression[645,682]
            body: ClassBody[651,682]
              body: PropertyDefinition[656,678] static
                key: Identifier[663,667] name="made"
                value: CallExpression[670,677]
                  callee: Identifier[670,675] name="given"
          elements[1]: Identifier[686,691] name="value"
  body[11]: ExpressionStatement[698,714]
    expression: CallExpression[698,713]
      callee: Identifier[698,711] name="buildsNothing"
```

## prints {"mode":"beautify"}: code

```
const attempt = (run) => {
  try {
    run();
  } catch (error) {
    say(error.name);
  }
};
class Alpha {
  num() {}
}
const word = say;
say(1, (new Alpha()).num(), 2);
class Retained {
  value() {
    return say("kept");
  }
}
say((new Retained()).value(), word === say);
function build() {
  let value = say("value");
  return [
    class {
      static made=given("static");
    },
    value
  ];
}
build();
attempt(() => {
  class Unread extends((() => 1)()){}
});
attempt(() => {
  class Unread extends([say]){}
});
function buildsNothing() {
  let value = say;
  return [
    class {
      static made=given();
    },
    value
  ];
}
buildsNothing();
```

## prints {"mode":"minify"}: code

```
const attempt=run=>{try{run()}catch(error){say(error.name)}};class Alpha{num(){}}const word=say;say(1,(new Alpha).num(),2);class Retained{value(){return say("kept")}}say((new Retained).value(),word===say);function build(){let value=say("value");return[class{static made=given("static")},value]}build();attempt(()=>{class Unread extends((()=>1)()){}});attempt(()=>{class Unread extends([say]){}});function buildsNothing(){let value=say;return[class{static made=given()},value]}buildsNothing();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":3,"pure_getters":true,"unsafe_arrows":true,"unsafe_methods":true,"pure_conversions":false},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
let s=s=>{try{s()}catch(s){say(s.name)}};class a{num(){}}let e=say;say(1,(new a).num(),2);say/*! kept */((new class{value(){return say(`kept`)}}).value(),e===say);(s=>class{static made=given(`static`)})(say(`value`)),s(()=>{class s extends(1){}}),s(()=>{class s extends([say]){}}),(s=>class{static made=given()})(say);
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2,"pure_conversions":false},"mangle":{"toplevel":true},"toplevel":true,"format":{"comments":"all"}}: code

```
// A class runs what it extends, and is made anew by each `new` of it.
let a=a=>{try{a()}catch(a){say(a.name)}};class e{num(){}}let t=say;say(1,(new e).num(),2);say/*! kept */((new class{value(){return say("kept")}}).value(),t===say);{say("value"),class{static made=given("static")}}a(()=>{class a extends(1){}}),a(()=>{class a extends([say]){}});{say,class{static made=given()}}
```

## prints {"mode":"copy"}: code

```
// A class runs what it extends, and is made anew by each `new` of it.
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		say(error.name);
	}
};
class Alpha {
	num() {
		;
		;
	}
}
const word = say;
say(1, new Alpha().num(), 2);
class Retained {
	value() {
		return say("kept");
	}
}
say /*! kept */(new Retained().value(), word === say);
function build() {
	let value = say("value");
	return [
		class {
			static made = given("static");
		},
		value
	];
}
build();
attempt(() => {
	class Unread extends (() => 1)() {}
});
attempt(() => {
	class Unread extends [say] {}
});
function buildsNothing() {
	let value = say;
	return [
		class {
			static made = given();
		},
		value
	];
}
buildsNothing();

```
