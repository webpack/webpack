## tokenizes: tokens

```
([0,1] {[1,2] name[4,7] :[7,8] name[9,14] function[15,23] ([24,25] )[25,26] {[27,28] name[31,38] .[38,39] name[39,42] ([42,43] string[43,54|44,53]="statement" )[54,55] ;[55,56] }[58,59] }[60,61] )[61,62] .[62,63] name[63,66] ([66,67] )[67,68] ;[68,69] var[71,74] name[75,82] =[83,84] {[85,86] name[88,91] :[91,92] function[93,101] *[101,102] ([103,104] )[104,105] {[106,107] name[110,117] .[117,118] name[118,121] ([121,122] string[122,129|123,128]="value" )[129,130] ;[130,131] name[134,139] num[140,141] ;[141,142] }[144,145] }[146,147] .[147,148] name[148,151] ([151,152] )[152,153] ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,174] .[174,175] name[175,179] ([179,180] )[180,181] .[181,182] name[182,187] )[187,188] ;[188,189] ([191,192] {[192,193] name[195,196] :[196,197] num[198,199] ,[199,200] name[202,205] :[205,206] function[207,215] ([216,217] )[217,218] {[219,220] name[223,230] .[230,231] name[231,234] ([234,235] string[235,241|236,240]="this" ,[241,242] this[243,247] .[247,248] name[248,249] )[249,250] ;[250,251] for[254,257] ([258,259] ;[259,260] ;[260,261] )[261,262] return[263,269] ;[269,270] }[272,273] }[274,275] )[275,276] .[276,277] name[277,280] ([280,281] )[281,282] ;[282,283] ([285,286] {[286,287] name[289,292] :[292,293] function[294,302] ([303,304] )[304,305] {[306,307] name[310,317] .[317,318] name[318,321] ([321,322] string[322,333|323,332]="arguments" ,[333,334] name[335,344] .[344,345] name[345,351] )[351,352] ;[352,353] for[356,359] ([360,361] ;[361,362] ;[362,363] )[363,364] return[365,371] ;[371,372] }[374,375] }[376,377] )[377,378] .[378,379] name[379,382] ([382,383] num[383,384] ,[384,385] num[386,387] )[387,388] ;[388,389] ([391,392] {[392,393] name[395,396] :[396,397] num[398,399] ,[399,400] name[402,405] :[405,406] function[407,415] ([416,417] )[417,418] {[419,420] name[423,430] .[430,431] name[431,434] ([434,435] string[435,441|436,440]="eval" ,[441,442] name[443,447] ([447,448] string[448,456|449,455]="this.x" )[456,457] )[457,458] ;[458,459] for[462,465] ([466,467] ;[467,468] ;[468,469] )[469,470] return[471,477] ;[477,478] }[480,481] }[482,483] )[483,484] .[484,485] name[485,488] ([488,489] )[489,490] ;[490,491] ([493,494] {[494,495] name[497,500] :[500,501] name[502,507] function[508,516] ([517,518] )[518,519] {[520,521] name[524,531] .[531,532] name[532,535] ([535,536] string[536,545|537,544]="chained" )[545,546] ;[546,547] }[549,550] }[551,552] )[552,553] .[555,556] name[556,559] ([559,560] )[560,561] .[563,564] name[564,568] ([568,569] function[569,577] ([578,579] )[579,580] {[581,582] name[585,592] .[592,593] name[593,596] ([596,597] string[597,603|598,602]="then" )[603,604] ;[604,605] }[607,608] )[608,609] ;[609,610] end=611
```

## parses: tree

```
Program[0,611] sourceType="module"
  body[0]: ExpressionStatement[0,69]
    expression: CallExpression[0,68]
      callee: MemberExpression[0,66]
        object: ObjectExpression[1,61]
          properties: Property[4,59] kind="init"
            key: Identifier[4,7] name="run"
            value: FunctionExpression[9,59] async
              body: BlockStatement[27,59]
                body: ExpressionStatement[31,56]
                  expression: CallExpression[31,55]
                    callee: MemberExpression[31,42]
                      object: Identifier[31,38] name="console"
                      property: Identifier[39,42] name="log"
                    arguments: Literal[43,54] value="statement" raw="\"statement\""
        property: Identifier[63,66] name="run"
  body[1]: VariableDeclaration[71,154] kind="var"
    declarations: VariableDeclarator[75,153]
      id: Identifier[75,82] name="started"
      init: CallExpression[85,153]
        callee: MemberExpression[85,151]
          object: ObjectExpression[85,147]
            properties: Property[88,145] kind="init"
              key: Identifier[88,91] name="run"
              value: FunctionExpression[93,145] generator
                body: BlockStatement[106,145]
                  body[0]: ExpressionStatement[110,131]
                    expression: CallExpression[110,130]
                      callee: MemberExpression[110,121]
                        object: Identifier[110,117] name="console"
                        property: Identifier[118,121] name="log"
                      arguments: Literal[122,129] value="value" raw="\"value\""
                  body[1]: ExpressionStatement[134,142]
                    expression: YieldExpression[134,141]
                      argument: Literal[140,141] value=1 raw="1"
          property: Identifier[148,151] name="run"
  body[2]: ExpressionStatement[155,189]
    expression: CallExpression[155,188]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments: MemberExpression[167,187]
        object: CallExpression[167,181]
          callee: MemberExpression[167,179]
            object: Identifier[167,174] name="started"
            property: Identifier[175,179] name="next"
        property: Identifier[182,187] name="value"
  body[3]: ExpressionStatement[191,283]
    expression: CallExpression[191,282]
      callee: MemberExpression[191,280]
        object: ObjectExpression[192,275]
          properties[0]: Property[195,199] kind="init"
            key: Identifier[195,196] name="x"
            value: Literal[198,199] value=1 raw="1"
          properties[1]: Property[202,273] kind="init"
            key: Identifier[202,205] name="run"
            value: FunctionExpression[207,273]
              body: BlockStatement[219,273]
                body[0]: ExpressionStatement[223,251]
                  expression: CallExpression[223,250]
                    callee: MemberExpression[223,234]
                      object: Identifier[223,230] name="console"
                      property: Identifier[231,234] name="log"
                    arguments[0]: Literal[235,241] value="this" raw="\"this\""
                    arguments[1]: MemberExpression[243,249]
                      object: ThisExpression[243,247]
                      property: Identifier[248,249] name="x"
                body[1]: ForStatement[254,270]
                  body: ReturnStatement[263,270]
        property: Identifier[277,280] name="run"
  body[4]: ExpressionStatement[285,389]
    expression: CallExpression[285,388]
      callee: MemberExpression[285,382]
        object: ObjectExpression[286,377]
          properties: Property[289,375] kind="init"
            key: Identifier[289,292] name="run"
            value: FunctionExpression[294,375]
              body: BlockStatement[306,375]
                body[0]: ExpressionStatement[310,353]
                  expression: CallExpression[310,352]
                    callee: MemberExpression[310,321]
                      object: Identifier[310,317] name="console"
                      property: Identifier[318,321] name="log"
                    arguments[0]: Literal[322,333] value="arguments" raw="\"arguments\""
                    arguments[1]: MemberExpression[335,351]
                      object: Identifier[335,344] name="arguments"
                      property: Identifier[345,351] name="length"
                body[1]: ForStatement[356,372]
                  body: ReturnStatement[365,372]
        property: Identifier[379,382] name="run"
      arguments[0]: Literal[383,384] value=1 raw="1"
      arguments[1]: Literal[386,387] value=2 raw="2"
  body[5]: ExpressionStatement[391,491]
    expression: CallExpression[391,490]
      callee: MemberExpression[391,488]
        object: ObjectExpression[392,483]
          properties[0]: Property[395,399] kind="init"
            key: Identifier[395,396] name="x"
            value: Literal[398,399] value=2 raw="2"
          properties[1]: Property[402,481] kind="init"
            key: Identifier[402,405] name="run"
            value: FunctionExpression[407,481]
              body: BlockStatement[419,481]
                body[0]: ExpressionStatement[423,459]
                  expression: CallExpression[423,458]
                    callee: MemberExpression[423,434]
                      object: Identifier[423,430] name="console"
                      property: Identifier[431,434] name="log"
                    arguments[0]: Literal[435,441] value="eval" raw="\"eval\""
                    arguments[1]: CallExpression[443,457]
                      callee: Identifier[443,447] name="eval"
                      arguments: Literal[448,456] value="this.x" raw="\"this.x\""
                body[1]: ForStatement[462,478]
                  body: ReturnStatement[471,478]
        property: Identifier[485,488] name="run"
  body[6]: ExpressionStatement[493,610]
    expression: CallExpression[493,609]
      callee: MemberExpression[493,568]
        object: CallExpression[493,561]
          callee: MemberExpression[493,559]
            object: ObjectExpression[494,552]
              properties: Property[497,550] kind="init"
                key: Identifier[497,500] name="run"
                value: FunctionExpression[502,550] async
                  body: BlockStatement[520,550]
                    body: ExpressionStatement[524,547]
                      expression: CallExpression[524,546]
                        callee: MemberExpression[524,535]
                          object: Identifier[524,531] name="console"
                          property: Identifier[532,535] name="log"
                        arguments: Literal[536,545] value="chained" raw="\"chained\""
            property: Identifier[556,559] name="run"
        property: Identifier[564,568] name="then"
      arguments: FunctionExpression[569,608]
        body: BlockStatement[581,608]
          body: ExpressionStatement[585,605]
            expression: CallExpression[585,604]
              callee: MemberExpression[585,596]
                object: Identifier[585,592] name="console"
                property: Identifier[593,596] name="log"
              arguments: Literal[597,603] value="then" raw="\"then\""
```

## prints {"mode":"beautify"}: code

```
(
  {
    run: async function() {
      console.log("statement");
    }
  }
).run();
var started =
  {
    run: function*() {
      console.log("value");
      yield 1;
    }
  }.run();
console.log(started.next().value);
(
  {
    x: 1,
    run: function() {
      console.log("this", this.x);
      for (;;) return;
    }
  }
).run();
(
  {
    run: function() {
      console.log("arguments", arguments.length);
      for (;;) return;
    }
  }
).run(1, 2);
(
  {
    x: 2,
    run: function() {
      console.log("eval", eval("this.x"));
      for (;;) return;
    }
  }
).run();
(
  {
    run: async function() {
      console.log("chained");
    }
  }
).run()
  .then(
  function() {
    console.log("then");
  }
);
```

## prints {"mode":"minify"}: code

```
({run:async function(){console.log("statement")}}).run();var started={run:function*(){console.log("value");yield 1}}.run();console.log(started.next().value);({x:1,run:function(){console.log("this",this.x);for(;;)return}}).run();({run:function(){console.log("arguments",arguments.length);for(;;)return}}).run(1,2);({x:2,run:function(){console.log("eval",eval("this.x"));for(;;)return}}).run();({run:async function(){console.log("chained")}}).run().then(function(){console.log("then")});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
({run:async function(){console.log("statement")}}).run();var started=function*(){console.log("value"),yield 1}();console.log(started.next().value),{x:1,run:function(){for(console.log("this",this.x);;)return}}.run(),{run:function(){for(console.log("arguments",arguments.length);;)return}}.run(1,2),{x:2,run:function(){for(console.log("eval",eval("this.x"));;)return}}.run(),{run:async function(){console.log("chained")}}.run().then(function(){console.log("then")});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({run:async function(){console.log("statement")}}).run();var started=function*(){console.log("value"),yield 1}();console.log(started.next().value),{x:1,run:function(){for(console.log("this",this.x);;)return}}.run(),{run:function(){for(console.log("arguments",arguments.length);;)return}}.run(1,2),{x:2,run:function(){for(console.log("eval",eval("this.x"));;)return}}.run(),{run:async function(){console.log("chained")}}.run().then(function(){console.log("then")});
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":false}: code

```
({run:async function(){console.log("statement")}}).run();var started={run:function*(){console.log("value"),yield 1}}.run();console.log(started.next().value),{x:1,run:function(){for(console.log("this",this.x);;)return}}.run(),{run:function(){for(console.log("arguments",arguments.length);;)return}}.run(1,2),{x:2,run:function(){for(console.log("eval",eval("this.x"));;)return}}.run(),{run:async function(){console.log("chained")}}.run().then(function(){console.log("then")});
```

## prints {"mode":"copy"}: code

```
({
	run: async function () {
		console.log("statement");
	}
}).run();

var started = {
	run: function* () {
		console.log("value");
		yield 1;
	}
}.run();
console.log(started.next().value);

({
	x: 1,
	run: function () {
		console.log("this", this.x);
		for (;;) return;
	}
}).run();

({
	run: function () {
		console.log("arguments", arguments.length);
		for (;;) return;
	}
}).run(1, 2);

({
	x: 2,
	run: function () {
		console.log("eval", eval("this.x"));
		for (;;) return;
	}
}).run();

({
	run: async function () {
		console.log("chained");
	}
})
	.run()
	.then(function () {
		console.log("then");
	});

```
