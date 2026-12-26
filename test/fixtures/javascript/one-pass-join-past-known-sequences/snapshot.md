## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,148|79,148|77,79]// var[149,152] name[153,154] =[155,156] {[157,158] name[159,160] :[160,161] num[162,163] }[164,165] ;[165,166] function[167,175] name[176,184] ([184,185] )[185,186] {[187,188] if[190,192] ([193,194] ([194,195] ([195,196] name[196,197] .[197,198] name[198,199] ,[199,200] num[201,202] )[202,203] </>/<=/>=[204,205] !/~[206,207] num[207,208] )[208,209] ==/!=/===/!==[210,213] ([214,215] name[215,224] [[224,225] num[225,226] ][226,227] ,[227,228] string[229,232|230,231]="a" )[232,233] )[233,234] name[235,242] .[242,243] name[243,246] ([246,247] string[247,253|248,252]="same" )[253,254] ;[254,255] else[257,261] name[262,269] .[269,270] name[270,273] ([273,274] string[274,281|275,280]="other" )[281,282] ;[282,283] }[284,285] comment[286,344|288,344|286,288]// var[345,348] name[349,355] =[356,357] {[358,359] name[361,365] :[365,366] function[367,375] ([376,377] name[377,384] ,[384,385] name[386,390] )[390,391] {[392,393] if[396,398] ([399,400] name[400,407] .[407,408] name[408,412] )[412,413] {[414,415] name[419,426] .[426,427] name[427,430] ([430,431] string[431,437|432,436]="sync" )[437,438] ;[438,439] if[443,445] ([446,447] name[447,451] )[451,452] {[453,454] name[459,463] ([463,464] name[464,471] )[471,472] ;[472,473] }[477,478] else[479,483] {[484,485] return[490,496] name[497,504] ;[504,505] }[509,510] }[513,514] else[515,519] {[520,521] return[525,531] string[532,539|533,538]="later" ;[539,540] }[543,544] }[546,547] }[548,549] ;[549,550] name[551,559] ([559,560] )[560,561] ;[561,562] name[563,570] .[570,571] name[571,574] ([574,575] name[577,583] .[583,584] name[584,588] ([588,589] {[589,590] }[590,591] )[591,592] ,[592,593] name[595,601] .[601,602] name[602,606] ([606,607] {[607,608] name[609,613] :[613,614] num[615,616] }[617,618] )[618,619] ,[619,620] name[622,628] .[628,629] name[629,633] ([633,634] {[634,635] name[636,640] :[640,641] num[642,643] }[644,645] ,[645,646] name[647,654] .[654,655] name[655,658] )[658,659] )[660,661] ;[661,662] end=663
```

## parses: tree

```
Program[0,663] sourceType="module"
  body[0]: VariableDeclaration[149,166] kind="var"
    declarations: VariableDeclarator[153,165]
      id: Identifier[153,154] name="o"
      init: ObjectExpression[157,165]
        properties: Property[159,163] kind="init"
          key: Identifier[159,160] name="q"
          value: Literal[162,163] value=1 raw="1"
  body[1]: FunctionDeclaration[167,285]
    id: Identifier[176,184] name="compared"
    body: BlockStatement[187,285]
      body: IfStatement[190,283]
        test: BinaryExpression[194,233] operator="==="
          left: BinaryExpression[195,208] operator=">"
            left: SequenceExpression[196,202]
              expressions[0]: MemberExpression[196,199]
                object: Identifier[196,197] name="o"
                property: Identifier[198,199] name="q"
              expressions[1]: Literal[201,202] value=0 raw="0"
            right: UnaryExpression[206,208] prefix operator="!"
              argument: Literal[207,208] value=1 raw="1"
          right: SequenceExpression[215,232]
            expressions[0]: MemberExpression[215,227] computed
              object: Identifier[215,224] name="arguments"
              property: Literal[225,226] value=0 raw="0"
            expressions[1]: Literal[229,232] value="a" raw="\"a\""
        consequent: ExpressionStatement[235,255]
          expression: CallExpression[235,254]
            callee: MemberExpression[235,246]
              object: Identifier[235,242] name="console"
              property: Identifier[243,246] name="log"
            arguments: Literal[247,253] value="same" raw="\"same\""
        alternate: ExpressionStatement[262,283]
          expression: CallExpression[262,282]
            callee: MemberExpression[262,273]
              object: Identifier[262,269] name="console"
              property: Identifier[270,273] name="log"
            arguments: Literal[274,281] value="other" raw="\"other\""
  body[2]: VariableDeclaration[345,550] kind="var"
    declarations: VariableDeclarator[349,549]
      id: Identifier[349,355] name="loader"
      init: ObjectExpression[358,549]
        properties: Property[361,547] kind="init"
          key: Identifier[361,365] name="load"
          value: FunctionExpression[367,547]
            params[0]: Identifier[377,384] name="options"
            params[1]: Identifier[386,390] name="then"
            body: BlockStatement[392,547]
              body: IfStatement[396,544]
                test: MemberExpression[400,412]
                  object: Identifier[400,407] name="options"
                  property: Identifier[408,412] name="sync"
                consequent: BlockStatement[414,514]
                  body[0]: ExpressionStatement[419,439]
                    expression: CallExpression[419,438]
                      callee: MemberExpression[419,430]
                        object: Identifier[419,426] name="console"
                        property: Identifier[427,430] name="log"
                      arguments: Literal[431,437] value="sync" raw="\"sync\""
                  body[1]: IfStatement[443,510]
                    test: Identifier[447,451] name="then"
                    consequent: BlockStatement[453,478]
                      body: ExpressionStatement[459,473]
                        expression: CallExpression[459,472]
                          callee: Identifier[459,463] name="then"
                          arguments: Identifier[464,471] name="options"
                    alternate: BlockStatement[484,510]
                      body: ReturnStatement[490,505]
                        argument: Identifier[497,504] name="options"
                alternate: BlockStatement[520,544]
                  body: ReturnStatement[525,540]
                    argument: Literal[532,539] value="later" raw="\"later\""
  body[3]: ExpressionStatement[551,562]
    expression: CallExpression[551,561]
      callee: Identifier[551,559] name="compared"
  body[4]: ExpressionStatement[563,662]
    expression: CallExpression[563,661]
      callee: MemberExpression[563,574]
        object: Identifier[563,570] name="console"
        property: Identifier[571,574] name="log"
      arguments[0]: CallExpression[577,592]
        callee: MemberExpression[577,588]
          object: Identifier[577,583] name="loader"
          property: Identifier[584,588] name="load"
        arguments: ObjectExpression[589,591]
      arguments[1]: CallExpression[595,619]
        callee: MemberExpression[595,606]
          object: Identifier[595,601] name="loader"
          property: Identifier[602,606] name="load"
        arguments: ObjectExpression[607,618]
          properties: Property[609,616] kind="init"
            key: Identifier[609,613] name="sync"
            value: Literal[615,616] value=1 raw="1"
      arguments[2]: CallExpression[622,659]
        callee: MemberExpression[622,633]
          object: Identifier[622,628] name="loader"
          property: Identifier[629,633] name="load"
        arguments[0]: ObjectExpression[634,645]
          properties: Property[636,643] kind="init"
            key: Identifier[636,640] name="sync"
            value: Literal[642,643] value=2 raw="2"
        arguments[1]: MemberExpression[647,658]
          object: Identifier[647,654] name="console"
          property: Identifier[655,658] name="log"
```

## prints {"mode":"beautify"}: code

```
var o = { q: 1 };
function compared() {
  if ((o.q, 0) > !1 === (arguments[0], "a")) console.log(
    "same"
  ); else console.log("other");
}
var loader = {
  load: function (options, then) {
    if (options.sync) {
      console.log("sync");
      if (then) {
        then(options);
      } else {
        return options;
      }
    } else {
      return "later";
    }
  },
};
compared();
console.log(
  loader.load({}),
  loader.load({ sync: 1 }),
  loader.load({ sync: 2 }, console.log)
);
```

## prints {"mode":"minify"}: code

```
var o={q:1};function compared(){if((o.q,0)>!1===(arguments[0],"a"))console.log("same");else console.log("other")}var loader={load:function(options,then){if(options.sync){console.log("sync");if(then){then(options)}else{return options}}else{return"later"}}};compared();console.log(loader.load({}),loader.load({sync:1}),loader.load({sync:2},console.log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={q:1};function compared(){(o.q,0)>!1===(arguments[0],"a")?console.log("same"):console.log("other")}var loader={load:function(options,then){if(!options.sync)return"later";console.log("sync");if(!then)return options;then(options)}};compared(),console.log(loader.load({}),loader.load({sync:1}),loader.load({sync:2},console.log));
```

## prints {"mode":"copy"}: code

```
// What a joined statement runs first lifts out of an operand only where the
// value left there was not known, as what holds it is decided by then.
var o = { q: 1 };
function compared() {
	if (((o.q, 0) > !1) === (arguments[0], "a")) console.log("same");
	else console.log("other");
}
// A branch returning at once leaves the rest listed once.
var loader = {
	load: function (options, then) {
		if (options.sync) {
			console.log("sync");
			if (then) {
				then(options);
			} else {
				return options;
			}
		} else {
			return "later";
		}
	}
};
compared();
console.log(
	loader.load({}),
	loader.load({ sync: 1 }),
	loader.load({ sync: 2 }, console.log)
);

```
