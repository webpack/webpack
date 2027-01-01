## tokenizes: tokens

```
name[0,7] .[7,8] name[8,29] =[30,31] function[32,40] ([41,42] name[42,50] ,[50,51] name[52,58] )[58,59] {[60,61] var[63,66] name[67,73] =[74,75] {[76,77] name[80,81] :[81,82] function[83,91] ([92,93] )[93,94] {[95,96] return[100,106] {[107,108] name[109,110] :[110,111] num[112,113] }[114,115] ;[115,116] }[119,120] }[122,123] ;[123,124] name[126,132] ([132,133] name[133,139] )[139,140] ;[140,141] return[143,149] name[150,156] .[156,157] name[157,158] ([158,159] )[159,160] .[160,161] name[161,162] +/-[163,164] name[165,173] .[173,174] name[174,175] ([175,176] )[176,177] .[177,178] name[178,179] ;[179,180] }[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[198,205] .[205,206] name[206,227] ([227,228] {[231,232] name[236,239] name[240,241] ([241,242] )[242,243] {[244,245] name[250,257] .[257,258] name[258,261] ([261,262] string[262,283|263,282]="external-callee-get" )[283,284] ;[284,285] return[290,296] function[297,305] ([306,307] )[307,308] {[309,310] name[316,323] .[323,324] name[324,327] ([327,328] string[328,343|329,342]="external-call" )[343,344] ;[344,345] return[351,357] {[358,359] name[366,369] name[370,371] ([371,372] )[372,373] {[374,375] name[383,390] .[390,391] name[391,394] ([394,395] string[395,415|396,414]="external-value-get" )[415,416] ;[416,417] return[425,431] num[432,435] ;[435,436] }[443,444] }[450,451] ;[451,452] }[457,458] ;[458,459] }[463,464] }[467,468] ,[468,469] function[472,480] ([481,482] name[482,488] )[488,489] {[490,491] name[495,502] .[502,503] name[503,506] ([506,507] string[507,524|508,523]="external-change" )[524,525] ;[525,526] name[530,536] .[536,537] name[537,538] =[539,540] function[541,549] ([550,551] )[551,552] {[553,554] name[559,566] .[566,567] name[567,570] ([570,571] string[571,593|572,592]="external-replacement" )[593,594] ;[594,595] return[600,606] {[607,608] name[609,610] :[610,611] num[612,615] }[616,617] ;[617,618] }[622,623] ;[623,624] }[627,628] )[630,631] )[632,633] ;[633,634] end=635
```

## parses: tree

```
Program[0,635] sourceType="module"
  body[0]: ExpressionStatement[0,183]
    expression: AssignmentExpression[0,182] operator="="
      left: MemberExpression[0,29]
        object: Identifier[0,7] name="console"
        property: Identifier[8,29] name="inspectReturnedObject"
      right: FunctionExpression[32,182]
        params[0]: Identifier[42,50] name="receiver"
        params[1]: Identifier[52,58] name="change"
        body: BlockStatement[60,182]
          body[0]: VariableDeclaration[63,124] kind="var"
            declarations: VariableDeclarator[67,123]
              id: Identifier[67,73] name="object"
              init: ObjectExpression[76,123]
                properties: Property[80,120] kind="init"
                  key: Identifier[80,81] name="p"
                  value: FunctionExpression[83,120]
                    body: BlockStatement[95,120]
                      body: ReturnStatement[100,116]
                        argument: ObjectExpression[107,115]
                          properties: Property[109,113] kind="init"
                            key: Identifier[109,110] name="a"
                            value: Literal[112,113] value=1 raw="1"
          body[1]: ExpressionStatement[126,141]
            expression: CallExpression[126,140]
              callee: Identifier[126,132] name="change"
              arguments: Identifier[133,139] name="object"
          body[2]: ReturnStatement[143,180]
            argument: BinaryExpression[150,179] operator="+"
              left: MemberExpression[150,162]
                object: CallExpression[150,160]
                  callee: MemberExpression[150,158]
                    object: Identifier[150,156] name="object"
                    property: Identifier[157,158] name="p"
                property: Identifier[161,162] name="a"
              right: MemberExpression[165,179]
                object: CallExpression[165,177]
                  callee: MemberExpression[165,175]
                    object: Identifier[165,173] name="receiver"
                    property: Identifier[174,175] name="p"
                property: Identifier[178,179] name="a"
  body[1]: ExpressionStatement[184,634]
    expression: CallExpression[184,633]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments: CallExpression[198,631]
        callee: MemberExpression[198,227]
          object: Identifier[198,205] name="console"
          property: Identifier[206,227] name="inspectReturnedObject"
        arguments[0]: ObjectExpression[231,468]
          properties: Property[236,464] kind="get"
            key: Identifier[240,241] name="p"
            value: FunctionExpression[241,464]
              body: BlockStatement[244,464]
                body[0]: ExpressionStatement[250,285]
                  expression: CallExpression[250,284]
                    callee: MemberExpression[250,261]
                      object: Identifier[250,257] name="console"
                      property: Identifier[258,261] name="log"
                    arguments: Literal[262,283] value="external-callee-get" raw="\"external-callee-get\""
                body[1]: ReturnStatement[290,459]
                  argument: FunctionExpression[297,458]
                    body: BlockStatement[309,458]
                      body[0]: ExpressionStatement[316,345]
                        expression: CallExpression[316,344]
                          callee: MemberExpression[316,327]
                            object: Identifier[316,323] name="console"
                            property: Identifier[324,327] name="log"
                          arguments: Literal[328,343] value="external-call" raw="\"external-call\""
                      body[1]: ReturnStatement[351,452]
                        argument: ObjectExpression[358,451]
                          properties: Property[366,444] kind="get"
                            key: Identifier[370,371] name="a"
                            value: FunctionExpression[371,444]
                              body: BlockStatement[374,444]
                                body[0]: ExpressionStatement[383,417]
                                  expression: CallExpression[383,416]
                                    callee: MemberExpression[383,394]
                                      object: Identifier[383,390] name="console"
                                      property: Identifier[391,394] name="log"
                                    arguments: Literal[395,415] value="external-value-get" raw="\"external-value-get\""
                                body[1]: ReturnStatement[425,436]
                                  argument: Literal[432,435] value=109 raw="109"
        arguments[1]: FunctionExpression[472,628]
          params: Identifier[482,488] name="object"
          body: BlockStatement[490,628]
            body[0]: ExpressionStatement[495,526]
              expression: CallExpression[495,525]
                callee: MemberExpression[495,506]
                  object: Identifier[495,502] name="console"
                  property: Identifier[503,506] name="log"
                arguments: Literal[507,524] value="external-change" raw="\"external-change\""
            body[1]: ExpressionStatement[530,624]
              expression: AssignmentExpression[530,623] operator="="
                left: MemberExpression[530,538]
                  object: Identifier[530,536] name="object"
                  property: Identifier[537,538] name="p"
                right: FunctionExpression[541,623]
                  body: BlockStatement[553,623]
                    body[0]: ExpressionStatement[559,595]
                      expression: CallExpression[559,594]
                        callee: MemberExpression[559,570]
                          object: Identifier[559,566] name="console"
                          property: Identifier[567,570] name="log"
                        arguments: Literal[571,593] value="external-replacement" raw="\"external-replacement\""
                    body[1]: ReturnStatement[600,618]
                      argument: ObjectExpression[607,617]
                        properties: Property[609,615] kind="init"
                          key: Identifier[609,610] name="a"
                          value: Literal[612,615] value=110 raw="110"
```

## prints {"mode":"beautify"}: code

```
console.inspectReturnedObject = function (receiver, change) {
  var object = {
    p: function () {
      return { a: 1 };
    },
  };
  change(object);
  return object.p().a + receiver.p().a;
};
console.log(
  console.inspectReturnedObject(
    {
      get p() {
        console.log("external-callee-get");
        return function () {
          console.log("external-call");
          return {
            get a() {
              console.log("external-value-get");
              return 109;
            },
          };
        };
      },
    },
    function (object) {
      console.log("external-change");
      object.p = function () {
        console.log("external-replacement");
        return { a: 110 };
      };
    }
  )
);
```

## prints {"mode":"minify"}: code

```
console.inspectReturnedObject=function(receiver,change){var object={p:function(){return{a:1}}};change(object);return object.p().a+receiver.p().a};console.log(console.inspectReturnedObject({get p(){console.log("external-callee-get");return function(){console.log("external-call");return{get a(){console.log("external-value-get");return 109}}}}},function(object){console.log("external-change");object.p=function(){console.log("external-replacement");return{a:110}}}));
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"toplevel":true}}: code

```
console.inspectReturnedObject=function(receiver,change){var object={p:function(){return{a:1}}};return change(object),object.p().a+receiver.p().a},console.log(console.inspectReturnedObject({get p(){return console.log("external-callee-get"),function(){return console.log("external-call"),{get a(){return console.log("external-value-get"),109}}}}},function(object){console.log("external-change"),object.p=function(){return console.log("external-replacement"),{a:110}}}));
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{"toplevel":true}}: code

```
console.inspectReturnedObject=function(e,o){var n={p:function(){return{a:1}}};return o(n),n.p().a+e.p().a},console.log(console.inspectReturnedObject({get p(){return console.log("external-callee-get"),function(){return console.log("external-call"),{get a(){return console.log("external-value-get"),109}}}}},function(e){console.log("external-change"),e.p=function(){return console.log("external-replacement"),{a:110}}}));
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"toplevel":true}}: code

```
console.inspectReturnedObject=function(receiver,change){var object={p:function(){return{a:1}}};return change(object),object.p().a+receiver.p().a},console.log(console.inspectReturnedObject({get p(){return console.log("external-callee-get"),function(){return console.log("external-call"),{get a(){return console.log("external-value-get"),109}}}}},function(object){console.log("external-change"),object.p=function(){return console.log("external-replacement"),{a:110}}}));
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{"toplevel":true}}: code

```
console.inspectReturnedObject=function(e,o){var n={p:function(){return{a:1}}};return o(n),n.p().a+e.p().a},console.log(console.inspectReturnedObject({get p(){return console.log("external-callee-get"),function(){return console.log("external-call"),{get a(){return console.log("external-value-get"),109}}}}},function(e){console.log("external-change"),e.p=function(){return console.log("external-replacement"),{a:110}}}));
```

## prints {"mode":"copy"}: code

```
console.inspectReturnedObject = function (receiver, change) {
	var object = {
		p: function () {
			return { a: 1 };
		}
	};
	change(object);
	return object.p().a + receiver.p().a;
};
console.log(
	console.inspectReturnedObject(
		{
			get p() {
				console.log("external-callee-get");
				return function () {
					console.log("external-call");
					return {
						get a() {
							console.log("external-value-get");
							return 109;
						}
					};
				};
			}
		},
		function (object) {
			console.log("external-change");
			object.p = function () {
				console.log("external-replacement");
				return { a: 110 };
			};
		}
	)
);

```
