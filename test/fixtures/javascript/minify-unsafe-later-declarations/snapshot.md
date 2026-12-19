## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,34] =[35,36] ([37,38] name[38,44] )[44,45] =>[46,48] ([49,50] {[50,51] name[52,55] :[55,56] name[57,63] ([63,64] name[64,70] )[70,71] ,[71,72] name[73,77] :[77,78] name[79,85] .[85,86] name[86,90] }[91,92] )[92,93] ;[93,94] const[96,101] name[102,108] =[109,110] ([111,112] name[112,118] )[118,119] =>[120,122] {[123,124] const[127,132] name[133,139] =[140,141] name[142,148] .[148,149] name[149,155] ([155,156] null[156,160] )[160,161] ;[161,162] const[165,170] name[171,177] =[178,179] name[180,186] .[186,187] name[187,193] ;[193,194] if[197,199] ([200,201] name[201,207] )[207,208] for[209,212] ([213,214] name[214,217] name[218,219] =[220,221] num[222,223] ;[223,224] name[225,226] </>/<=/>=[227,228] name[229,235] .[235,236] name[236,242] ;[242,243] name[244,245] ++/--[245,247] )[247,248] name[249,255] [[255,256] name[256,262] [[262,263] name[263,264] ][264,265] ][265,266] =[267,268] true[269,273] ;[273,274] return[277,283] name[284,290] ;[290,291] }[293,294] ;[294,295] name[297,307] .[307,308] name[308,320] =[321,322] name[323,335] ;[335,336] const[338,343] name[344,349] =[350,351] ([352,353] )[353,354] =>[355,357] name[358,363] ;[363,364] try[366,369] {[370,371] name[374,379] ([379,380] )[380,381] ;[381,382] }[384,385] catch[386,391] ([392,393] name[393,398] )[398,399] {[400,401] name[404,411] .[411,412] name[412,415] ([415,416] name[416,421] instanceof[422,432] name[433,447] )[447,448] ;[448,449] }[451,452] const[454,459] name[460,465] =[466,467] num[468,469] ;[469,470] name[472,479] .[479,480] name[480,483] ([483,484] name[484,489] ([489,490] )[490,491] )[491,492] ;[492,493] }[494,495] )[495,496] ([496,497] )[497,498] ;[498,499] end=500
```

## parses: tree

```
Program[0,500] sourceType="module"
  body: ExpressionStatement[0,499]
    expression: CallExpression[0,498]
      callee: FunctionExpression[1,495]
        body: BlockStatement[13,495]
          body[0]: VariableDeclaration[16,94] kind="const"
            declarations: VariableDeclarator[22,93]
              id: Identifier[22,34] name="createConfig"
              init: ArrowFunctionExpression[37,93] expression
                params: Identifier[38,44] name="config"
                body: ObjectExpression[50,92]
                  properties[0]: Property[52,71] kind="init"
                    key: Identifier[52,55] name="ids"
                    value: CallExpression[57,71]
                      callee: Identifier[57,63] name="lookup"
                      arguments: Identifier[64,70] name="config"
                  properties[1]: Property[73,90] kind="init"
                    key: Identifier[73,77] name="size"
                    value: MemberExpression[79,90]
                      object: Identifier[79,85] name="config"
                      property: Identifier[86,90] name="size"
          body[1]: VariableDeclaration[96,295] kind="const"
            declarations: VariableDeclarator[102,294]
              id: Identifier[102,108] name="lookup"
              init: ArrowFunctionExpression[111,294]
                params: Identifier[112,118] name="config"
                body: BlockStatement[123,294]
                  body[0]: VariableDeclaration[127,162] kind="const"
                    declarations: VariableDeclarator[133,161]
                      id: Identifier[133,139] name="result"
                      init: CallExpression[142,161]
                        callee: MemberExpression[142,155]
                          object: Identifier[142,148] name="Object"
                          property: Identifier[149,155] name="create"
                        arguments: Literal[156,160] raw="null"
                  body[1]: VariableDeclaration[165,194] kind="const"
                    declarations: VariableDeclarator[171,193]
                      id: Identifier[171,177] name="groups"
                      init: MemberExpression[180,193]
                        object: Identifier[180,186] name="config"
                        property: Identifier[187,193] name="groups"
                  body[2]: IfStatement[197,274]
                    test: Identifier[201,207] name="groups"
                    consequent: ForStatement[209,274]
                      init: VariableDeclaration[214,223] kind="let"
                        declarations: VariableDeclarator[218,223]
                          id: Identifier[218,219] name="i"
                          init: Literal[222,223] value=0 raw="0"
                      test: BinaryExpression[225,242] operator="<"
                        left: Identifier[225,226] name="i"
                        right: MemberExpression[229,242]
                          object: Identifier[229,235] name="groups"
                          property: Identifier[236,242] name="length"
                      update: UpdateExpression[244,247] operator="++"
                        argument: Identifier[244,245] name="i"
                      body: ExpressionStatement[249,274]
                        expression: AssignmentExpression[249,273] operator="="
                          left: MemberExpression[249,266] computed
                            object: Identifier[249,255] name="result"
                            property: MemberExpression[256,265] computed
                              object: Identifier[256,262] name="groups"
                              property: Identifier[263,264] name="i"
                          right: Literal[269,273] value=true raw="true"
                  body[3]: ReturnStatement[277,291]
                    argument: Identifier[284,290] name="result"
          body[2]: ExpressionStatement[297,336]
            expression: AssignmentExpression[297,335] operator="="
              left: MemberExpression[297,320]
                object: Identifier[297,307] name="globalThis"
                property: Identifier[308,320] name="createConfig"
              right: Identifier[323,335] name="createConfig"
          body[3]: VariableDeclaration[338,364] kind="const"
            declarations: VariableDeclarator[344,363]
              id: Identifier[344,349] name="early"
              init: ArrowFunctionExpression[352,363] expression
                body: Identifier[358,363] name="later"
          body[4]: TryStatement[366,452]
            block: BlockStatement[370,385]
              body: ExpressionStatement[374,382]
                expression: CallExpression[374,381]
                  callee: Identifier[374,379] name="early"
            handler: CatchClause[386,452]
              param: Identifier[393,398] name="error"
              body: BlockStatement[400,452]
                body: ExpressionStatement[404,449]
                  expression: CallExpression[404,448]
                    callee: MemberExpression[404,415]
                      object: Identifier[404,411] name="console"
                      property: Identifier[412,415] name="log"
                    arguments: BinaryExpression[416,447] operator="instanceof"
                      left: Identifier[416,421] name="error"
                      right: Identifier[433,447] name="ReferenceError"
          body[5]: VariableDeclaration[454,470] kind="const"
            declarations: VariableDeclarator[460,469]
              id: Identifier[460,465] name="later"
              init: Literal[468,469] value=1 raw="1"
          body[6]: ExpressionStatement[472,493]
            expression: CallExpression[472,492]
              callee: MemberExpression[472,483]
                object: Identifier[472,479] name="console"
                property: Identifier[480,483] name="log"
              arguments: CallExpression[484,491]
                callee: Identifier[484,489] name="early"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const createConfig = (config) => (
      { ids: lookup(config), size: config.size }
    );
    const lookup = (config) => {
      const result = Object.create(null);
      const groups = config.groups;
      if (groups) for (let i = 0; i < groups.length; i++) result[groups[i]] =
        true;
      return result;
    };
    globalThis.createConfig = createConfig;
    const early = () => later;
    try {
      early();
    } catch (error) {
      console.log(error instanceof ReferenceError);
    }
    const later = 1;
    console.log(early());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const createConfig=config=>({ids:lookup(config),size:config.size});const lookup=config=>{const result=Object.create(null);const groups=config.groups;if(groups)for(let i=0;i<groups.length;i++)result[groups[i]]=true;return result};globalThis.createConfig=createConfig;const early=()=>later;try{early()}catch(error){console.log(error instanceof ReferenceError)}const later=1;console.log(early())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{let lookup=config=>{let result=Object.create(null),groups=config.groups;if(groups)for(let i=0;i<groups.length;i++)result[groups[i]]=!0;return result};globalThis.createConfig=config=>({ids:lookup(config),size:config.size});let early=()=>later;try{early()}catch(error){console.log(error instanceof ReferenceError)}let later=1;console.log(early())}
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
{let lookup=config=>{let result=Object.create(null),groups=config.groups;if(groups)for(let i=0;i<groups.length;i++)result[groups[i]]=!0;return result};globalThis.createConfig=config=>({ids:lookup(config),size:config.size});let early=()=>1;try{early()}catch(error){console.log(error instanceof ReferenceError)}console.log(early())}
```

## prints {"mode":"copy"}: code

```
(function () {
	const createConfig = (config) => ({ ids: lookup(config), size: config.size });
	const lookup = (config) => {
		const result = Object.create(null);
		const groups = config.groups;
		if (groups) for (let i = 0; i < groups.length; i++) result[groups[i]] = true;
		return result;
	};
	globalThis.createConfig = createConfig;
	const early = () => later;
	try {
		early();
	} catch (error) {
		console.log(error instanceof ReferenceError);
	}
	const later = 1;
	console.log(early());
})();

```
