## tokenizes: tokens

```
name[0,10] .[10,11] name[11,22] =[23,24] ([25,26] name[26,31] ,[31,32] name[33,37] )[37,38] =>[39,41] {[42,43] name[45,48] name[49,55] ;[55,56] name[58,63] ([63,64] ([64,65] name[65,69] )[69,70] =>[71,73] {[74,75] if[78,80] ([81,82] name[82,86] ==/!=/===/!==[87,90] string[91,105|92,104]="node_modules" )[105,106] return[107,113] true[114,118] ;[118,119] name[122,128] =[129,130] name[131,135] ([135,136] name[136,140] )[140,141] ;[141,142] if[145,147] ([148,149] name[149,155] )[155,156] return[157,163] true[164,168] ;[168,169] }[171,172] )[172,173] ;[173,174] return[176,182] name[183,189] ;[189,190] }[191,192] ;[192,193] name[195,202] .[202,203] name[203,206] ([206,207] name[209,219] .[219,220] name[220,231] ([231,232] ([235,236] name[236,241] )[241,242] =>[243,245] name[246,251] ([251,252] string[252,261|253,260]="project" )[261,262] ,[262,263] ([266,267] name[267,271] )[271,272] =>[273,275] name[276,280] +/-[281,282] string[283,298|284,297]="/package.json" )[300,301] )[302,303] ;[303,304] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: ExpressionStatement[0,193]
    expression: AssignmentExpression[0,192] operator="="
      left: MemberExpression[0,22]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,22] name="findPackage"
      right: ArrowFunctionExpression[25,192]
        params[0]: Identifier[26,31] name="visit"
        params[1]: Identifier[33,37] name="find"
        body: BlockStatement[42,192]
          body[0]: VariableDeclaration[45,56] kind="let"
            declarations: VariableDeclarator[49,55]
              id: Identifier[49,55] name="result"
          body[1]: ExpressionStatement[58,174]
            expression: CallExpression[58,173]
              callee: Identifier[58,63] name="visit"
              arguments: ArrowFunctionExpression[64,172]
                params: Identifier[65,69] name="name"
                body: BlockStatement[74,172]
                  body[0]: IfStatement[78,119]
                    test: BinaryExpression[82,105] operator="==="
                      left: Identifier[82,86] name="name"
                      right: Literal[91,105] value="node_modules" raw="\"node_modules\""
                    consequent: ReturnStatement[107,119]
                      argument: Literal[114,118] value=true raw="true"
                  body[1]: ExpressionStatement[122,142]
                    expression: AssignmentExpression[122,141] operator="="
                      left: Identifier[122,128] name="result"
                      right: CallExpression[131,141]
                        callee: Identifier[131,135] name="find"
                        arguments: Identifier[136,140] name="name"
                  body[2]: IfStatement[145,169]
                    test: Identifier[149,155] name="result"
                    consequent: ReturnStatement[157,169]
                      argument: Literal[164,168] value=true raw="true"
          body[2]: ReturnStatement[176,190]
            argument: Identifier[183,189] name="result"
  body[1]: ExpressionStatement[195,304]
    expression: CallExpression[195,303]
      callee: MemberExpression[195,206]
        object: Identifier[195,202] name="console"
        property: Identifier[203,206] name="log"
      arguments: CallExpression[209,301]
        callee: MemberExpression[209,231]
          object: Identifier[209,219] name="globalThis"
          property: Identifier[220,231] name="findPackage"
        arguments[0]: ArrowFunctionExpression[235,262] expression
          params: Identifier[236,241] name="check"
          body: CallExpression[246,262]
            callee: Identifier[246,251] name="check"
            arguments: Literal[252,261] value="project" raw="\"project\""
        arguments[1]: ArrowFunctionExpression[266,298] expression
          params: Identifier[267,271] name="name"
          body: BinaryExpression[276,298] operator="+"
            left: Identifier[276,280] name="name"
            right: Literal[283,298] value="/package.json" raw="\"/package.json\""
```

## prints {"mode":"beautify"}: code

```
globalThis.findPackage =
  (visit, find) => {
    let result;
    visit(
      name => {
        if (name === "node_modules") return true;
        result = find(name);
        if (result) return true;
      }
    );
    return result;
  };
console.log(
  globalThis.findPackage(
    check => check("project"),
    name => name + "/package.json"
  )
);
```

## prints {"mode":"minify"}: code

```
globalThis.findPackage=(visit,find)=>{let result;visit(name=>{if(name==="node_modules")return true;result=find(name);if(result)return true});return result};console.log(globalThis.findPackage(check=>check("project"),name=>name+"/package.json"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
globalThis.findPackage=(e,n)=>{let a;return e(e=>{if(e==="node_modules"||(a=n(e)))return!0}),a},console.log(globalThis.findPackage(e=>e("project"),e=>e+"/package.json"));
```

## prints {"mode":"copy"}: code

```
globalThis.findPackage = (visit, find) => {
	let result;
	visit((name) => {
		if (name === "node_modules") return true;
		result = find(name);
		if (result) return true;
	});
	return result;
};

console.log(
	globalThis.findPackage(
		(check) => check("project"),
		(name) => name + "/package.json"
	)
);

```
