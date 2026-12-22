## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] var[27,30] name[31,35] =[36,37] name[38,44] .[44,45] name[45,49] ;[49,50] name[52,59] .[59,60] name[60,63] ([63,64] name[64,68] )[68,69] ;[69,70] var[72,75] name[76,84] =[85,86] !/~[87,88] name[88,94] .[94,95] name[95,102] ;[102,103] var[105,108] name[109,112] =[113,114] !/~[115,116] name[116,124] &&[125,127] name[128,134] .[134,135] name[135,140] ;[140,141] var[143,146] name[147,153] ;[153,154] if[156,158] ([159,160] name[160,163] )[163,164] {[165,166] name[169,175] =[176,177] name[178,184] .[184,185] name[185,190] ;[190,191] name[194,200] .[200,201] name[201,206] =[207,208] num[209,210] ;[210,211] }[213,214] else[215,219] {[220,221] name[224,230] =[231,232] name[233,239] .[239,240] name[240,248] ;[248,249] }[251,252] name[254,261] .[261,262] name[262,265] ([265,266] name[266,270] ,[270,271] name[272,278] .[278,279] name[279,284] )[284,285] ;[285,286] }[287,288] name[289,295] ([295,296] {[296,297] name[298,302] :[302,303] string[304,311|305,310]="first" ,[311,312] name[313,320] :[320,321] true[322,326] ,[326,327] name[328,333] :[333,334] num[335,336] ,[336,337] name[338,343] :[343,344] {[345,346] }[346,347] ,[347,348] name[349,357] :[357,358] {[359,360] name[361,366] :[366,367] num[368,369] }[370,371] }[372,373] )[373,374] ;[374,375] name[376,382] ([382,383] {[383,384] name[385,389] :[389,390] string[391,399|392,398]="second" ,[399,400] name[401,408] :[408,409] false[410,415] ,[415,416] name[417,422] :[422,423] num[424,425] ,[425,426] name[427,432] :[432,433] {[434,435] }[435,436] ,[436,437] name[438,446] :[446,447] {[448,449] name[450,455] :[455,456] num[457,458] }[459,460] }[461,462] )[462,463] ;[463,464] end=465
```

## parses: tree

```
Program[0,465] sourceType="module"
  body[0]: FunctionDeclaration[0,288]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,22] name="source"
    body: BlockStatement[24,288]
      body[0]: VariableDeclaration[27,50] kind="var"
        declarations: VariableDeclarator[31,49]
          id: Identifier[31,35] name="kept"
          init: MemberExpression[38,49]
            object: Identifier[38,44] name="source"
            property: Identifier[45,49] name="keep"
      body[1]: ExpressionStatement[52,70]
        expression: CallExpression[52,69]
          callee: MemberExpression[52,63]
            object: Identifier[52,59] name="console"
            property: Identifier[60,63] name="log"
          arguments: Identifier[64,68] name="kept"
      body[2]: VariableDeclaration[72,103] kind="var"
        declarations: VariableDeclarator[76,102]
          id: Identifier[76,84] name="inverted"
          init: UnaryExpression[87,102] prefix operator="!"
            argument: MemberExpression[88,102]
              object: Identifier[88,94] name="source"
              property: Identifier[95,102] name="enabled"
      body[3]: VariableDeclaration[105,141] kind="var"
        declarations: VariableDeclarator[109,140]
          id: Identifier[109,112] name="use"
          init: LogicalExpression[115,140] operator="&&"
            left: UnaryExpression[115,124] prefix operator="!"
              argument: Identifier[116,124] name="inverted"
            right: MemberExpression[128,140]
              object: Identifier[128,134] name="source"
              property: Identifier[135,140] name="other"
      body[4]: VariableDeclaration[143,154] kind="var"
        declarations: VariableDeclarator[147,153]
          id: Identifier[147,153] name="result"
      body[5]: IfStatement[156,252]
        test: Identifier[160,163] name="use"
        consequent: BlockStatement[165,214]
          body[0]: ExpressionStatement[169,191]
            expression: AssignmentExpression[169,190] operator="="
              left: Identifier[169,175] name="result"
              right: MemberExpression[178,190]
                object: Identifier[178,184] name="source"
                property: Identifier[185,190] name="proxy"
          body[1]: ExpressionStatement[194,211]
            expression: AssignmentExpression[194,210] operator="="
              left: MemberExpression[194,206]
                object: Identifier[194,200] name="result"
                property: Identifier[201,206] name="value"
              right: Literal[209,210] value=1 raw="1"
        alternate: BlockStatement[220,252]
          body: ExpressionStatement[224,249]
            expression: AssignmentExpression[224,248] operator="="
              left: Identifier[224,230] name="result"
              right: MemberExpression[233,248]
                object: Identifier[233,239] name="source"
                property: Identifier[240,248] name="fallback"
      body[6]: ExpressionStatement[254,286]
        expression: CallExpression[254,285]
          callee: MemberExpression[254,265]
            object: Identifier[254,261] name="console"
            property: Identifier[262,265] name="log"
          arguments[0]: Identifier[266,270] name="kept"
          arguments[1]: MemberExpression[272,284]
            object: Identifier[272,278] name="result"
            property: Identifier[279,284] name="value"
  body[1]: ExpressionStatement[289,375]
    expression: CallExpression[289,374]
      callee: Identifier[289,295] name="choose"
      arguments: ObjectExpression[296,373]
        properties[0]: Property[298,311] kind="init"
          key: Identifier[298,302] name="keep"
          value: Literal[304,311] value="first" raw="\"first\""
        properties[1]: Property[313,326] kind="init"
          key: Identifier[313,320] name="enabled"
          value: Literal[322,326] value=true raw="true"
        properties[2]: Property[328,336] kind="init"
          key: Identifier[328,333] name="other"
          value: Literal[335,336] value=1 raw="1"
        properties[3]: Property[338,347] kind="init"
          key: Identifier[338,343] name="proxy"
          value: ObjectExpression[345,347]
        properties[4]: Property[349,371] kind="init"
          key: Identifier[349,357] name="fallback"
          value: ObjectExpression[359,371]
            properties: Property[361,369] kind="init"
              key: Identifier[361,366] name="value"
              value: Literal[368,369] value=2 raw="2"
  body[2]: ExpressionStatement[376,464]
    expression: CallExpression[376,463]
      callee: Identifier[376,382] name="choose"
      arguments: ObjectExpression[383,462]
        properties[0]: Property[385,399] kind="init"
          key: Identifier[385,389] name="keep"
          value: Literal[391,399] value="second" raw="\"second\""
        properties[1]: Property[401,415] kind="init"
          key: Identifier[401,408] name="enabled"
          value: Literal[410,415] value=false raw="false"
        properties[2]: Property[417,425] kind="init"
          key: Identifier[417,422] name="other"
          value: Literal[424,425] value=1 raw="1"
        properties[3]: Property[427,436] kind="init"
          key: Identifier[427,432] name="proxy"
          value: ObjectExpression[434,436]
        properties[4]: Property[438,460] kind="init"
          key: Identifier[438,446] name="fallback"
          value: ObjectExpression[448,460]
            properties: Property[450,458] kind="init"
              key: Identifier[450,455] name="value"
              value: Literal[457,458] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function choose(source) {
  var kept = source.keep;
  console.log(kept);
  var inverted = !source.enabled;
  var use = !inverted && source.other;
  var result;
  if (use) {
    result = source.proxy;
    result.value = 1;
  } else {
    result = source.fallback;
  }
  console.log(kept, result.value);
}
choose({
  keep: "first",
  enabled: true,
  other: 1,
  proxy: {},
  fallback: { value: 2 },
});
choose({
  keep: "second",
  enabled: false,
  other: 1,
  proxy: {},
  fallback: { value: 3 },
});
```

## prints {"mode":"minify"}: code

```
function choose(source){var kept=source.keep;console.log(kept);var inverted=!source.enabled;var use=!inverted&&source.other;var result;if(use){result=source.proxy;result.value=1}else{result=source.fallback}console.log(kept,result.value)}choose({keep:"first",enabled:true,other:1,proxy:{},fallback:{value:2}});choose({keep:"second",enabled:false,other:1,proxy:{},fallback:{value:3}});
```

## prints {"compress":{"defaults":true,"toplevel":true},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function choose(source){var kept=source.keep,result;console.log(kept),!!source.enabled&&source.other?(result=source.proxy).value=1:result=source.fallback,console.log(kept,result.value)}choose({keep:"first",enabled:!0,other:1,proxy:{},fallback:{value:2}}),choose({keep:"second",enabled:!1,other:1,proxy:{},fallback:{value:3}});
```

## prints {"compress":{"defaults":true,"toplevel":true,"join_vars":false},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function choose(source){var kept=source.keep;console.log(kept);var use=!!source.enabled&&source.other;var result;use?(result=source.proxy).value=1:result=source.fallback,console.log(kept,result.value)}choose({keep:"first",enabled:!0,other:1,proxy:{},fallback:{value:2}}),choose({keep:"second",enabled:!1,other:1,proxy:{},fallback:{value:3}});
```

## prints {"mode":"copy"}: code

```
function choose(source) {
	var kept = source.keep;
	console.log(kept);
	var inverted = !source.enabled;
	var use = !inverted && source.other;
	var result;
	if (use) {
		result = source.proxy;
		result.value = 1;
	} else {
		result = source.fallback;
	}
	console.log(kept, result.value);
}
choose({ keep: "first", enabled: true, other: 1, proxy: {}, fallback: { value: 2 } });
choose({ keep: "second", enabled: false, other: 1, proxy: {}, fallback: { value: 3 } });

```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"join_vars":false},"mangle":false,"module":false}: code

```
function choose(source){var kept=source.keep;console.log(kept);var use=!!source.enabled&&source.other;var result;use?(result=source.proxy).value=1:result=source.fallback,console.log(kept,result.value)}choose({keep:"first",enabled:!0,other:1,proxy:{},fallback:{value:2}}),choose({keep:"second",enabled:!1,other:1,proxy:{},fallback:{value:3}});
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true},"mangle":false,"module":false}: code

```
function choose(source){var kept=source.keep,result;console.log(kept),!!source.enabled&&source.other?(result=source.proxy).value=1:result=source.fallback,console.log(kept,result.value)}choose({keep:"first",enabled:!0,other:1,proxy:{},fallback:{value:2}}),choose({keep:"second",enabled:!1,other:1,proxy:{},fallback:{value:3}});
```
