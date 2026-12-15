## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,29] ,[29,30] name[31,38] ,[38,39] name[40,46] )[46,47] {[48,49] var[51,54] name[55,60] ,[60,61] name[62,65] ,[65,66] name[67,72] ,[72,73] name[74,80] =[81,82] num[83,84] ;[84,85] for[87,90] ([91,92] name[92,95] name[96,101] =[102,103] num[104,105] ;[105,106] name[107,112] </>/<=/>=[113,114] name[115,120] .[120,121] name[121,127] ;[127,128] name[129,134] ++/--[134,136] )[136,137] {[138,139] name[142,147] =[148,149] name[150,155] [[155,156] name[156,161] ][161,162] ;[162,163] name[166,169] =[170,171] name[172,177] .[177,178] name[178,180] ;[180,181] if[184,186] ([187,188] name[188,193] =[194,195] name[196,203] [[203,204] name[204,207] ][207,208] )[208,209] {[210,211] if[215,217] ([218,219] name[219,226] )[226,227] name[228,233] .[233,234] name[234,239] =[240,241] num[242,243] ;[243,244] if[248,250] ([251,252] name[252,258] )[258,259] {[260,261] name[266,271] .[271,272] name[272,277] _=[278,280] num[281,282] ;[282,283] if[288,290] ([291,292] name[292,297] .[297,298] name[298,304] )[304,305] name[306,311] .[311,312] name[312,318] =[319,320] true[321,325] ;[325,326] name[331,337] ([337,338] name[338,343] .[343,344] name[344,349] )[349,350] ;[350,351] }[355,356] name[360,366] _=[367,369] name[370,375] .[375,376] name[376,381] ;[381,382] }[385,386] if[389,391] ([392,393] name[393,399] )[399,400] name[401,407] ([407,408] name[408,411] )[411,412] ;[412,413] }[415,416] if[418,420] ([421,422] name[422,429] &&[430,432] name[433,438] .[438,439] name[439,445] )[445,446] {[447,448] if[451,453] ([454,455] name[455,461] )[461,462] name[463,469] =[470,471] num[472,473] ;[473,474] name[477,483] _=[484,486] name[487,492] .[492,493] name[493,499] ;[499,500] if[503,505] ([506,507] name[507,513] </>/<=/>=[514,515] num[516,517] )[517,518] name[519,525] &&[526,528] name[529,535] ([535,536] name[536,542] )[542,543] ;[543,544] }[546,547] return[549,555] name[556,562] ;[562,563] }[564,565] for[566,569] ([570,571] const[571,576] name[577,584] name[585,587] [[588,589] false[589,594] ,[594,595] true[596,600] ][600,601] )[601,602] {[603,604] const[606,611] name[612,619] =[620,621] [[622,623] {[623,624] name[625,627] :[627,628] string[629,632|630,631]="a" ,[632,633] name[634,640] :[640,641] true[642,646] }[647,648] ,[648,649] {[650,651] name[652,654] :[654,655] string[656,659|657,658]="b" }[660,661] ][661,662] ;[662,663] name[665,672] .[672,673] name[673,676] ([676,677] name[677,682] ([682,683] name[683,690] ,[690,691] name[692,699] ,[699,700] {[701,702] name[703,704] :[704,705] {[706,707] name[708,713] :[713,714] num[715,716] }[717,718] }[719,720] ,[720,721] name[722,729] .[729,730] name[730,733] )[733,734] )[734,735] ;[735,736] name[738,745] .[745,746] name[746,749] ([749,750] name[750,755] ([755,756] name[756,763] ,[763,764] name[765,772] ,[772,773] {[774,775] }[775,776] ,[776,777] null[778,782] )[782,783] )[783,784] ;[784,785] }[786,787] end=788
```

## parses: tree

```
Program[0,788] sourceType="module"
  body[0]: FunctionDeclaration[0,565]
    id: Identifier[9,14] name="merge"
    params[0]: Identifier[15,20] name="items"
    params[1]: Identifier[22,29] name="enabled"
    params[2]: Identifier[31,38] name="pending"
    params[3]: Identifier[40,46] name="report"
    body: BlockStatement[48,565]
      body[0]: VariableDeclaration[51,85] kind="var"
        declarations[0]: VariableDeclarator[55,60]
          id: Identifier[55,60] name="entry"
        declarations[1]: VariableDeclarator[62,65]
          id: Identifier[62,65] name="key"
        declarations[2]: VariableDeclarator[67,72]
          id: Identifier[67,72] name="found"
        declarations[3]: VariableDeclarator[74,84]
          id: Identifier[74,80] name="result"
          init: Literal[83,84] value=0 raw="0"
      body[1]: ForStatement[87,416]
        init: VariableDeclaration[92,105] kind="let"
          declarations: VariableDeclarator[96,105]
            id: Identifier[96,101] name="index"
            init: Literal[104,105] value=0 raw="0"
        test: BinaryExpression[107,127] operator="<"
          left: Identifier[107,112] name="index"
          right: MemberExpression[115,127]
            object: Identifier[115,120] name="items"
            property: Identifier[121,127] name="length"
        update: UpdateExpression[129,136] operator="++"
          argument: Identifier[129,134] name="index"
        body: BlockStatement[138,416]
          body[0]: ExpressionStatement[142,163]
            expression: AssignmentExpression[142,162] operator="="
              left: Identifier[142,147] name="entry"
              right: MemberExpression[150,162] computed
                object: Identifier[150,155] name="items"
                property: Identifier[156,161] name="index"
          body[1]: ExpressionStatement[166,181]
            expression: AssignmentExpression[166,180] operator="="
              left: Identifier[166,169] name="key"
              right: MemberExpression[172,180]
                object: Identifier[172,177] name="entry"
                property: Identifier[178,180] name="id"
          body[2]: IfStatement[184,386]
            test: AssignmentExpression[188,208] operator="="
              left: Identifier[188,193] name="found"
              right: MemberExpression[196,208] computed
                object: Identifier[196,203] name="pending"
                property: Identifier[204,207] name="key"
            consequent: BlockStatement[210,386]
              body[0]: IfStatement[215,244]
                test: Identifier[219,226] name="enabled"
                consequent: ExpressionStatement[228,244]
                  expression: AssignmentExpression[228,243] operator="="
                    left: MemberExpression[228,239]
                      object: Identifier[228,233] name="found"
                      property: Identifier[234,239] name="count"
                    right: Literal[242,243] value=0 raw="0"
              body[1]: IfStatement[248,356]
                test: Identifier[252,258] name="report"
                consequent: BlockStatement[260,356]
                  body[0]: ExpressionStatement[266,283]
                    expression: AssignmentExpression[266,282] operator="+="
                      left: MemberExpression[266,277]
                        object: Identifier[266,271] name="found"
                        property: Identifier[272,277] name="count"
                      right: Literal[281,282] value=1 raw="1"
                  body[1]: IfStatement[288,326]
                    test: MemberExpression[292,304]
                      object: Identifier[292,297] name="entry"
                      property: Identifier[298,304] name="active"
                    consequent: ExpressionStatement[306,326]
                      expression: AssignmentExpression[306,325] operator="="
                        left: MemberExpression[306,318]
                          object: Identifier[306,311] name="found"
                          property: Identifier[312,318] name="active"
                        right: Literal[321,325] value=true raw="true"
                  body[2]: ExpressionStatement[331,351]
                    expression: CallExpression[331,350]
                      callee: Identifier[331,337] name="report"
                      arguments: MemberExpression[338,349]
                        object: Identifier[338,343] name="found"
                        property: Identifier[344,349] name="count"
              body[2]: ExpressionStatement[360,382]
                expression: AssignmentExpression[360,381] operator="+="
                  left: Identifier[360,366] name="result"
                  right: MemberExpression[370,381]
                    object: Identifier[370,375] name="found"
                    property: Identifier[376,381] name="count"
          body[3]: IfStatement[389,413]
            test: Identifier[393,399] name="report"
            consequent: ExpressionStatement[401,413]
              expression: CallExpression[401,412]
                callee: Identifier[401,407] name="report"
                arguments: Identifier[408,411] name="key"
      body[2]: IfStatement[418,547]
        test: LogicalExpression[422,445] operator="&&"
          left: Identifier[422,429] name="enabled"
          right: MemberExpression[433,445]
            object: Identifier[433,438] name="items"
            property: Identifier[439,445] name="length"
        consequent: BlockStatement[447,547]
          body[0]: IfStatement[451,474]
            test: Identifier[455,461] name="report"
            consequent: ExpressionStatement[463,474]
              expression: AssignmentExpression[463,473] operator="="
                left: Identifier[463,469] name="result"
                right: Literal[472,473] value=1 raw="1"
          body[1]: ExpressionStatement[477,500]
            expression: AssignmentExpression[477,499] operator="+="
              left: Identifier[477,483] name="result"
              right: MemberExpression[487,499]
                object: Identifier[487,492] name="items"
                property: Identifier[493,499] name="length"
          body[2]: IfStatement[503,544]
            test: BinaryExpression[507,517] operator=">"
              left: Identifier[507,513] name="result"
              right: Literal[516,517] value=1 raw="1"
            consequent: ExpressionStatement[519,544]
              expression: LogicalExpression[519,543] operator="&&"
                left: Identifier[519,525] name="report"
                right: CallExpression[529,543]
                  callee: Identifier[529,535] name="report"
                  arguments: Identifier[536,542] name="result"
      body[3]: ReturnStatement[549,563]
        argument: Identifier[556,562] name="result"
  body[1]: ForOfStatement[566,787]
    left: VariableDeclaration[571,584] kind="const"
      declarations: VariableDeclarator[577,584]
        id: Identifier[577,584] name="enabled"
    right: ArrayExpression[588,601]
      elements[0]: Literal[589,594] value=false raw="false"
      elements[1]: Literal[596,600] value=true raw="true"
    body: BlockStatement[603,787]
      body[0]: VariableDeclaration[606,663] kind="const"
        declarations: VariableDeclarator[612,662]
          id: Identifier[612,619] name="entries"
          init: ArrayExpression[622,662]
            elements[0]: ObjectExpression[623,648]
              properties[0]: Property[625,632] kind="init"
                key: Identifier[625,627] name="id"
                value: Literal[629,632] value="a" raw="\"a\""
              properties[1]: Property[634,646] kind="init"
                key: Identifier[634,640] name="active"
                value: Literal[642,646] value=true raw="true"
            elements[1]: ObjectExpression[650,661]
              properties: Property[652,659] kind="init"
                key: Identifier[652,654] name="id"
                value: Literal[656,659] value="b" raw="\"b\""
      body[1]: ExpressionStatement[665,736]
        expression: CallExpression[665,735]
          callee: MemberExpression[665,676]
            object: Identifier[665,672] name="console"
            property: Identifier[673,676] name="log"
          arguments: CallExpression[677,734]
            callee: Identifier[677,682] name="merge"
            arguments[0]: Identifier[683,690] name="entries"
            arguments[1]: Identifier[692,699] name="enabled"
            arguments[2]: ObjectExpression[701,720]
              properties: Property[703,718] kind="init"
                key: Identifier[703,704] name="a"
                value: ObjectExpression[706,718]
                  properties: Property[708,716] kind="init"
                    key: Identifier[708,713] name="count"
                    value: Literal[715,716] value=2 raw="2"
            arguments[3]: MemberExpression[722,733]
              object: Identifier[722,729] name="console"
              property: Identifier[730,733] name="log"
      body[2]: ExpressionStatement[738,785]
        expression: CallExpression[738,784]
          callee: MemberExpression[738,749]
            object: Identifier[738,745] name="console"
            property: Identifier[746,749] name="log"
          arguments: CallExpression[750,783]
            callee: Identifier[750,755] name="merge"
            arguments[0]: Identifier[756,763] name="entries"
            arguments[1]: Identifier[765,772] name="enabled"
            arguments[2]: ObjectExpression[774,776]
            arguments[3]: Literal[778,782] raw="null"
```

## prints {"mode":"beautify"}: code

```
function merge(items, enabled, pending, report) {
  var entry, key, found, result = 0;
  for (let index = 0; index < items.length; index++) {
    entry = items[index];
    key = entry.id;
    if (found = pending[key]) {
      if (enabled) found.count = 0;
      if (report) {
        found.count += 1;
        if (entry.active) found.active = true;
        report(found.count);
      }
      result += found.count;
    }
    if (report) report(key);
  }
  if (enabled && items.length) {
    if (report) result = 1;
    result += items.length;
    if (result > 1) report && report(result);
  }
  return result;
}
for (const enabled of [false, true]) {
  const entries = [{ id: "a", active: true }, { id: "b" }];
  console.log(merge(entries, enabled, { a: { count: 2 } }, console.log));
  console.log(merge(entries, enabled, {}, null));
}
```

## prints {"mode":"minify"}: code

```
function merge(items,enabled,pending,report){var entry,key,found,result=0;for(let index=0;index<items.length;index++){entry=items[index];key=entry.id;if(found=pending[key]){if(enabled)found.count=0;if(report){found.count+=1;if(entry.active)found.active=true;report(found.count)}result+=found.count}if(report)report(key)}if(enabled&&items.length){if(report)result=1;result+=items.length;if(result>1)report&&report(result)}return result}for(const enabled of[false,true]){const entries=[{id:"a",active:true},{id:"b"}];console.log(merge(entries,enabled,{a:{count:2}},console.log));console.log(merge(entries,enabled,{},null))}
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function merge(items,enabled,pending,report){var entry,key,found,result=0;for(let index=0;index<items.length;index++){if(found=pending[key=(entry=items[index]).id]){if(enabled)found.count=0;if(report){found.count+=1;if(entry.active)found.active=!0;report(found.count)}result+=found.count}report&&report(key)}if(enabled&&items.length){if(report)result=1;result+=items.length,result>1&&report&&report(result)}return result}for(let enabled of[!1,!0]){let entries=[{id:"a",active:!0},{id:"b"}];console.log(merge(entries,enabled,{a:{count:2}},console.log)),console.log(merge(entries,enabled,{},null))}
```

## prints {"mode":"copy"}: code

```
function merge(items, enabled, pending, report) {
	var entry, key, found, result = 0;
	for (let index = 0; index < items.length; index++) {
		entry = items[index];
		key = entry.id;
		if (found = pending[key]) {
			if (enabled) found.count = 0;
			if (report) {
				found.count += 1;
				if (entry.active) found.active = true;
				report(found.count);
			}
			result += found.count;
		}
		if (report) report(key);
	}
	if (enabled && items.length) {
		if (report) result = 1;
		result += items.length;
		if (result > 1) report && report(result);
	}
	return result;
}
for (const enabled of [false, true]) {
	const entries = [{ id: "a", active: true }, { id: "b" }];
	console.log(merge(entries, enabled, { a: { count: 2 } }, console.log));
	console.log(merge(entries, enabled, {}, null));
}

```
