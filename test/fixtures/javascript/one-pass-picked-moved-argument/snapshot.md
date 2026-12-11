## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,124|79,124|77,79]// function[125,133] name[134,138] ([138,139] name[139,142] )[142,143] {[144,145] return[147,153] name[154,157] .[157,158] name[158,161] ([161,162] )[162,163] ;[163,164] }[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[181,185] ([185,186] {[186,187] name[190,193] :[193,194] function[195,203] ([204,205] )[205,206] {[207,208] return[212,218] num[219,220] ;[220,221] }[224,225] }[227,228] )[228,229] )[230,231] ;[231,232] var[233,236] name[237,242] =[243,244] num[245,246] ;[246,247] function[248,256] name[257,264] ([264,265] name[265,268] )[268,269] {[270,271] return[273,279] name[280,283] .[283,284] name[284,288] ([288,289] )[289,290] ;[290,291] }[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[308,315] ([315,316] {[316,317] name[320,324] :[324,325] function[326,334] ([335,336] )[336,337] {[338,339] return[343,349] name[350,355] ++/--[355,357] ;[357,358] }[361,362] }[364,365] )[365,366] ,[366,367] name[369,374] )[375,376] ;[376,377] function[378,386] name[387,395] ([395,396] name[396,399] )[399,400] {[401,402] return[404,410] name[411,414] .[414,415] name[415,418] ([418,419] )[419,420] ;[420,421] }[422,423] name[424,431] .[431,432] name[432,435] ([435,436] name[438,446] ([446,447] {[447,448] name[451,454] :[454,455] function[456,464] ([465,466] )[466,467] {[468,469] name[473,480] .[480,481] name[481,484] ([484,485] string[485,492|486,491]="first" )[492,493] ;[493,494] return[498,504] num[505,506] ;[506,507] }[510,511] }[513,514] )[514,515] )[516,517] ;[517,518] comment[519,582|521,582|519,521]// function[583,591] name[592,595] ([595,596] name[596,599] )[599,600] {[601,602] return[604,610] name[611,614] .[614,615] name[615,618] ([618,619] )[619,620] ;[620,621] }[622,623] name[624,631] .[631,632] name[632,635] ([635,636] name[638,641] ([641,642] {[642,643] name[646,649] :[649,650] function[651,659] ([660,661] )[661,662] {[663,664] return[668,674] this[675,679] .[679,680] name[680,685] ;[685,686] }[689,690] ,[690,691] name[694,699] :[699,700] num[701,702] }[704,705] )[705,706] )[707,708] ;[708,709] function[710,718] name[719,725] ([725,726] name[726,729] )[729,730] {[731,732] return[734,740] name[741,744] .[744,745] name[745,748] ([748,749] )[749,750] ;[750,751] }[752,753] name[754,761] .[761,762] name[762,765] ([765,766] name[768,774] ([774,775] {[775,776] name[779,782] name[783,786] ([786,787] )[787,788] {[789,790] name[794,801] .[801,802] name[802,805] ([805,806] string[806,814|807,813]="getter" )[814,815] ;[815,816] return[820,826] function[827,835] ([836,837] )[837,838] {[839,840] return[845,851] num[852,853] ;[853,854] }[858,859] ;[859,860] }[863,864] }[866,867] )[867,868] )[869,870] ;[870,871] function[872,880] name[881,890] ([890,891] name[891,894] )[894,895] {[896,897] return[899,905] name[906,909] .[909,910] name[910,913] ([913,914] )[914,915] ;[915,916] }[917,918] name[919,926] .[926,927] name[927,930] ([930,931] name[933,942] ([942,943] {[943,944] name[947,956] :[956,957] {[958,959] name[963,966] :[966,967] function[968,976] ([977,978] )[978,979] {[980,981] return[986,992] num[993,994] ;[994,995] }[999,1000] }[1003,1004] }[1006,1007] )[1007,1008] )[1009,1010] ;[1010,1011] end=1012
```

## parses: tree

```
Program[0,1012] sourceType="module"
  body[0]: FunctionDeclaration[125,166]
    id: Identifier[134,138] name="pick"
    params: Identifier[139,142] name="obj"
    body: BlockStatement[144,166]
      body: ReturnStatement[147,164]
        argument: CallExpression[154,163]
          callee: MemberExpression[154,161]
            object: Identifier[154,157] name="obj"
            property: Identifier[158,161] name="bar"
  body[1]: ExpressionStatement[167,232]
    expression: CallExpression[167,231]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments: CallExpression[181,229]
        callee: Identifier[181,185] name="pick"
        arguments: ObjectExpression[186,228]
          properties: Property[190,225] kind="init"
            key: Identifier[190,193] name="bar"
            value: FunctionExpression[195,225]
              body: BlockStatement[207,225]
                body: ReturnStatement[212,221]
                  argument: Literal[219,220] value=2 raw="2"
  body[2]: VariableDeclaration[233,247] kind="var"
    declarations: VariableDeclarator[237,246]
      id: Identifier[237,242] name="count"
      init: Literal[245,246] value=0 raw="0"
  body[3]: FunctionDeclaration[248,293]
    id: Identifier[257,264] name="counted"
    params: Identifier[265,268] name="obj"
    body: BlockStatement[270,293]
      body: ReturnStatement[273,291]
        argument: CallExpression[280,290]
          callee: MemberExpression[280,288]
            object: Identifier[280,283] name="obj"
            property: Identifier[284,288] name="next"
  body[4]: ExpressionStatement[294,377]
    expression: CallExpression[294,376]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: CallExpression[308,366]
        callee: Identifier[308,315] name="counted"
        arguments: ObjectExpression[316,365]
          properties: Property[320,362] kind="init"
            key: Identifier[320,324] name="next"
            value: FunctionExpression[326,362]
              body: BlockStatement[338,362]
                body: ReturnStatement[343,358]
                  argument: UpdateExpression[350,357] operator="++"
                    argument: Identifier[350,355] name="count"
      arguments[1]: Identifier[369,374] name="count"
  body[5]: FunctionDeclaration[378,423]
    id: Identifier[387,395] name="prefixed"
    params: Identifier[396,399] name="obj"
    body: BlockStatement[401,423]
      body: ReturnStatement[404,421]
        argument: CallExpression[411,420]
          callee: MemberExpression[411,418]
            object: Identifier[411,414] name="obj"
            property: Identifier[415,418] name="run"
  body[6]: ExpressionStatement[424,518]
    expression: CallExpression[424,517]
      callee: MemberExpression[424,435]
        object: Identifier[424,431] name="console"
        property: Identifier[432,435] name="log"
      arguments: CallExpression[438,515]
        callee: Identifier[438,446] name="prefixed"
        arguments: ObjectExpression[447,514]
          properties: Property[451,511] kind="init"
            key: Identifier[451,454] name="run"
            value: FunctionExpression[456,511]
              body: BlockStatement[468,511]
                body[0]: ExpressionStatement[473,494]
                  expression: CallExpression[473,493]
                    callee: MemberExpression[473,484]
                      object: Identifier[473,480] name="console"
                      property: Identifier[481,484] name="log"
                    arguments: Literal[485,492] value="first" raw="\"first\""
                body[1]: ReturnStatement[498,507]
                  argument: Literal[505,506] value=3 raw="3"
  body[7]: FunctionDeclaration[583,623]
    id: Identifier[592,595] name="own"
    params: Identifier[596,599] name="obj"
    body: BlockStatement[601,623]
      body: ReturnStatement[604,621]
        argument: CallExpression[611,620]
          callee: MemberExpression[611,618]
            object: Identifier[611,614] name="obj"
            property: Identifier[615,618] name="get"
  body[8]: ExpressionStatement[624,709]
    expression: CallExpression[624,708]
      callee: MemberExpression[624,635]
        object: Identifier[624,631] name="console"
        property: Identifier[632,635] name="log"
      arguments: CallExpression[638,706]
        callee: Identifier[638,641] name="own"
        arguments: ObjectExpression[642,705]
          properties[0]: Property[646,690] kind="init"
            key: Identifier[646,649] name="get"
            value: FunctionExpression[651,690]
              body: BlockStatement[663,690]
                body: ReturnStatement[668,686]
                  argument: MemberExpression[675,685]
                    object: ThisExpression[675,679]
                    property: Identifier[680,685] name="value"
          properties[1]: Property[694,702] kind="init"
            key: Identifier[694,699] name="value"
            value: Literal[701,702] value=4 raw="4"
  body[9]: FunctionDeclaration[710,753]
    id: Identifier[719,725] name="getter"
    params: Identifier[726,729] name="obj"
    body: BlockStatement[731,753]
      body: ReturnStatement[734,751]
        argument: CallExpression[741,750]
          callee: MemberExpression[741,748]
            object: Identifier[741,744] name="obj"
            property: Identifier[745,748] name="bar"
  body[10]: ExpressionStatement[754,871]
    expression: CallExpression[754,870]
      callee: MemberExpression[754,765]
        object: Identifier[754,761] name="console"
        property: Identifier[762,765] name="log"
      arguments: CallExpression[768,868]
        callee: Identifier[768,774] name="getter"
        arguments: ObjectExpression[775,867]
          properties: Property[779,864] kind="get"
            key: Identifier[783,786] name="bar"
            value: FunctionExpression[786,864]
              body: BlockStatement[789,864]
                body[0]: ExpressionStatement[794,816]
                  expression: CallExpression[794,815]
                    callee: MemberExpression[794,805]
                      object: Identifier[794,801] name="console"
                      property: Identifier[802,805] name="log"
                    arguments: Literal[806,814] value="getter" raw="\"getter\""
                body[1]: ReturnStatement[820,860]
                  argument: FunctionExpression[827,859]
                    body: BlockStatement[839,859]
                      body: ReturnStatement[845,854]
                        argument: Literal[852,853] value=5 raw="5"
  body[11]: FunctionDeclaration[872,918]
    id: Identifier[881,890] name="inherited"
    params: Identifier[891,894] name="obj"
    body: BlockStatement[896,918]
      body: ReturnStatement[899,916]
        argument: CallExpression[906,915]
          callee: MemberExpression[906,913]
            object: Identifier[906,909] name="obj"
            property: Identifier[910,913] name="bar"
  body[12]: ExpressionStatement[919,1011]
    expression: CallExpression[919,1010]
      callee: MemberExpression[919,930]
        object: Identifier[919,926] name="console"
        property: Identifier[927,930] name="log"
      arguments: CallExpression[933,1008]
        callee: Identifier[933,942] name="inherited"
        arguments: ObjectExpression[943,1007]
          properties: Property[947,1004] kind="init"
            key: Identifier[947,956] name="__proto__"
            value: ObjectExpression[958,1004]
              properties: Property[963,1000] kind="init"
                key: Identifier[963,966] name="bar"
                value: FunctionExpression[968,1000]
                  body: BlockStatement[980,1000]
                    body: ReturnStatement[986,995]
                      argument: Literal[993,994] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function pick(obj) {
  return obj.bar();
}
console.log(
  pick(
    {
      bar: function() {
        return 2;
      }
    }
  )
);
var count = 0;
function counted(obj) {
  return obj.next();
}
console.log(
  counted(
    {
      next: function() {
        return count++;
      }
    }
  ),
  count
);
function prefixed(obj) {
  return obj.run();
}
console.log(
  prefixed(
    {
      run: function() {
        console.log("first");
        return 3;
      }
    }
  )
);
function own(obj) {
  return obj.get();
}
console.log(
  own(
    {
      get: function() {
        return this.value;
      },
      value: 4
    }
  )
);
function getter(obj) {
  return obj.bar();
}
console.log(
  getter(
    {
      get bar() {
        console.log("getter");
        return function() {
          return 5;
        };
      }
    }
  )
);
function inherited(obj) {
  return obj.bar();
}
console.log(
  inherited(
    {
      __proto__: {
        bar: function() {
          return 6;
        }
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function pick(obj){return obj.bar()}console.log(pick({bar:function(){return 2}}));var count=0;function counted(obj){return obj.next()}console.log(counted({next:function(){return count++}}),count);function prefixed(obj){return obj.run()}console.log(prefixed({run:function(){console.log("first");return 3}}));function own(obj){return obj.get()}console.log(own({get:function(){return this.value},value:4}));function getter(obj){return obj.bar()}console.log(getter({get bar(){console.log("getter");return function(){return 5}}}));function inherited(obj){return obj.bar()}console.log(inherited({__proto__:{bar:function(){return 6}}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2);var count=0;console.log(count++,count),console.log((console.log("first"),3)),console.log({get:function(){return this.value},value:4}.get()),console.log({get bar(){return console.log("getter"),function(){return 5}}}.bar()),console.log({__proto__:{bar:function(){return 6}}}.bar());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(obj){return obj.bar()}console.log(pick({bar:function(){return 2}}));var count=0;function counted(obj){return obj.next()}console.log(counted({next:function(){return count++}}),count);function prefixed(obj){return obj.run()}console.log(prefixed({run:function(){return console.log("first"),3}}));function own(obj){return obj.get()}console.log(own({get:function(){return this.value},value:4}));function getter(obj){return obj.bar()}console.log(getter({get bar(){return console.log("getter"),function(){return 5}}}));function inherited(obj){return obj.bar()}console.log(inherited({__proto__:{bar:function(){return 6}}}));
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
console.log(2);var n=0;console.log(n++,n),console.log((console.log("first"),3)),console.log({get:function(){return this.value},value:4}.get()),console.log({get bar(){return console.log("getter"),function(){return 5}}}.bar()),console.log({__proto__:{bar:function(){return 6}}}.bar());
```

## prints {"mode":"copy"}: code

```
// A function read off an object literal passed for a parameter, called once
// there, prints as what that function returns.
function pick(obj) {
	return obj.bar();
}
console.log(
	pick({
		bar: function () {
			return 2;
		}
	})
);
var count = 0;
function counted(obj) {
	return obj.next();
}
console.log(
	counted({
		next: function () {
			return count++;
		}
	}),
	count
);
function prefixed(obj) {
	return obj.run();
}
console.log(
	prefixed({
		run: function () {
			console.log("first");
			return 3;
		}
	})
);
// One reading `this` takes the literal as `this`, so it stays.
function own(obj) {
	return obj.get();
}
console.log(
	own({
		get: function () {
			return this.value;
		},
		value: 4
	})
);
function getter(obj) {
	return obj.bar();
}
console.log(
	getter({
		get bar() {
			console.log("getter");
			return function () {
				return 5;
			};
		}
	})
);
function inherited(obj) {
	return obj.bar();
}
console.log(
	inherited({
		__proto__: {
			bar: function () {
				return 6;
			}
		}
	})
);

```
