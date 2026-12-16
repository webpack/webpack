## tokenizes: tokens

```
name[0,10] .[10,11] name[11,23] =[24,25] function[26,34] ([35,36] name[36,42] )[42,43] {[44,45] const[47,52] name[53,56] =[57,58] {[59,60] name[61,67] ([67,68] )[68,69] {[70,71] }[71,72] }[73,74] ;[74,75] var[77,80] name[81,86] =[87,88] comment[89,102|91,100|89,91]/* name[103,106] .[106,107] name[107,113] ([113,114] ...[114,117] name[117,123] )[123,124] ;[124,125] var[127,130] name[131,137] =[138,139] comment[140,153|142,151|140,142]/* name[154,157] .[157,158] name[158,164] ([164,165] ...[165,168] name[168,174] )[174,175] ;[175,176] }[177,178] ;[178,179] name[180,190] .[190,191] name[191,202] =[203,204] function[205,213] ([214,215] name[215,221] )[221,222] {[223,224] const[226,231] name[232,235] =[236,237] {[238,239] name[242,248] ([248,249] name[249,257] )[257,258] {[259,260] return[264,270] name[271,279] ;[279,280] }[283,284] }[286,287] ;[287,288] var[290,293] name[294,300] =[301,302] comment[303,316|305,314|303,305]/* name[317,320] .[320,321] name[321,327] ([327,328] ...[328,331] name[331,337] )[337,338] ;[338,339] var[341,344] name[345,349] =[350,351] comment[352,365|354,363|352,354]/* name[366,369] .[369,370] name[370,376] ([376,377] ...[377,380] name[380,386] )[386,387] ;[387,388] return[390,396] name[397,401] ;[401,402] }[403,404] ;[404,405] const[406,411] name[412,418] =[419,420] {[421,422] *[424,425] [[425,426] name[426,432] .[432,433] name[433,441] ][441,442] ([442,443] )[443,444] {[445,446] name[449,456] .[456,457] name[457,460] ([460,461] string[461,469|462,468]="spread" )[469,470] ;[470,471] name[474,479] num[480,481] ;[481,482] }[484,485] }[486,487] ;[487,488] name[489,499] .[499,500] name[500,512] ([512,513] name[513,519] )[519,520] ;[520,521] name[522,529] .[529,530] name[530,533] ([533,534] name[534,544] .[544,545] name[545,556] ([556,557] name[557,563] )[563,564] )[564,565] ;[565,566] end=567
```

## parses: tree

```
Program[0,567] sourceType="module"
  body[0]: ExpressionStatement[0,179]
    expression: AssignmentExpression[0,178] operator="="
      left: MemberExpression[0,23]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,23] name="runPureCalls"
      right: FunctionExpression[26,178]
        params: Identifier[36,42] name="values"
        body: BlockStatement[44,178]
          body[0]: VariableDeclaration[47,75] kind="const"
            declarations: VariableDeclarator[53,74]
              id: Identifier[53,56] name="api"
              init: ObjectExpression[59,74]
                properties: Property[61,72] method kind="init"
                  key: Identifier[61,67] name="method"
                  value: FunctionExpression[67,72]
                    body: BlockStatement[70,72]
          body[1]: VariableDeclaration[77,125] kind="var"
            declarations: VariableDeclarator[81,124]
              id: Identifier[81,86] name="first"
              init: CallExpression[103,124]
                callee: MemberExpression[103,113]
                  object: Identifier[103,106] name="api"
                  property: Identifier[107,113] name="method"
                arguments: SpreadElement[114,123]
                  argument: Identifier[117,123] name="values"
          body[2]: VariableDeclaration[127,176] kind="var"
            declarations: VariableDeclarator[131,175]
              id: Identifier[131,137] name="second"
              init: CallExpression[154,175]
                callee: MemberExpression[154,164]
                  object: Identifier[154,157] name="api"
                  property: Identifier[158,164] name="method"
                arguments: SpreadElement[165,174]
                  argument: Identifier[168,174] name="values"
  body[1]: ExpressionStatement[180,405]
    expression: AssignmentExpression[180,404] operator="="
      left: MemberExpression[180,202]
        object: Identifier[180,190] name="globalThis"
        property: Identifier[191,202] name="runRealCall"
      right: FunctionExpression[205,404]
        params: Identifier[215,221] name="values"
        body: BlockStatement[223,404]
          body[0]: VariableDeclaration[226,288] kind="const"
            declarations: VariableDeclarator[232,287]
              id: Identifier[232,235] name="api"
              init: ObjectExpression[238,287]
                properties: Property[242,284] method kind="init"
                  key: Identifier[242,248] name="method"
                  value: FunctionExpression[248,284]
                    params: Identifier[249,257] name="iterator"
                    body: BlockStatement[259,284]
                      body: ReturnStatement[264,280]
                        argument: Identifier[271,279] name="iterator"
          body[1]: VariableDeclaration[290,339] kind="var"
            declarations: VariableDeclarator[294,338]
              id: Identifier[294,300] name="unused"
              init: CallExpression[317,338]
                callee: MemberExpression[317,327]
                  object: Identifier[317,320] name="api"
                  property: Identifier[321,327] name="method"
                arguments: SpreadElement[328,337]
                  argument: Identifier[331,337] name="values"
          body[2]: VariableDeclaration[341,388] kind="var"
            declarations: VariableDeclarator[345,387]
              id: Identifier[345,349] name="read"
              init: CallExpression[366,387]
                callee: MemberExpression[366,376]
                  object: Identifier[366,369] name="api"
                  property: Identifier[370,376] name="method"
                arguments: SpreadElement[377,386]
                  argument: Identifier[380,386] name="values"
          body[3]: ReturnStatement[390,402]
            argument: Identifier[397,401] name="read"
  body[2]: VariableDeclaration[406,488] kind="const"
    declarations: VariableDeclarator[412,487]
      id: Identifier[412,418] name="values"
      init: ObjectExpression[421,487]
        properties: Property[424,485] computed method kind="init"
          key: MemberExpression[426,441]
            object: Identifier[426,432] name="Symbol"
            property: Identifier[433,441] name="iterator"
          value: FunctionExpression[442,485] generator
            body: BlockStatement[445,485]
              body[0]: ExpressionStatement[449,471]
                expression: CallExpression[449,470]
                  callee: MemberExpression[449,460]
                    object: Identifier[449,456] name="console"
                    property: Identifier[457,460] name="log"
                  arguments: Literal[461,469] value="spread" raw="\"spread\""
              body[1]: ExpressionStatement[474,482]
                expression: YieldExpression[474,481]
                  argument: Literal[480,481] value=7 raw="7"
  body[3]: ExpressionStatement[489,521]
    expression: CallExpression[489,520]
      callee: MemberExpression[489,512]
        object: Identifier[489,499] name="globalThis"
        property: Identifier[500,512] name="runPureCalls"
      arguments: Identifier[513,519] name="values"
  body[4]: ExpressionStatement[522,566]
    expression: CallExpression[522,565]
      callee: MemberExpression[522,533]
        object: Identifier[522,529] name="console"
        property: Identifier[530,533] name="log"
      arguments: CallExpression[534,564]
        callee: MemberExpression[534,556]
          object: Identifier[534,544] name="globalThis"
          property: Identifier[545,556] name="runRealCall"
        arguments: Identifier[557,563] name="values"
```

## prints {"mode":"beautify"}: code

```
globalThis.runPureCalls =
  function(values) {
    const api = { method() {} };
    var first = api.method(...values);
    var second = api.method(...values);
  };
globalThis.runRealCall =
  function(values) {
    const api =
      {
        method(iterator) {
          return iterator;
        }
      };
    var unused = api.method(...values);
    var read = api.method(...values);
    return read;
  };
const values =
  {
    * [Symbol.iterator]() {
      console.log("spread");
      yield 7;
    }
  };
globalThis.runPureCalls(values);
console.log(globalThis.runRealCall(values));
```

## prints {"mode":"minify"}: code

```
globalThis.runPureCalls=function(values){const api={method(){}};var first=api.method(...values);var second=api.method(...values)};globalThis.runRealCall=function(values){const api={method(iterator){return iterator}};var unused=api.method(...values);var read=api.method(...values);return read};const values={*[Symbol.iterator](){console.log("spread");yield 7}};globalThis.runPureCalls(values);console.log(globalThis.runRealCall(values));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.runPureCalls=function(values){[...values],[...values]},globalThis.runRealCall=function(values){let api={method:iterator=>iterator};return[...values],api.method(...values)};const values={*[Symbol.iterator](){console.log("spread"),yield 7}};globalThis.runPureCalls(values),console.log(globalThis.runRealCall(values));
```

## prints {"mode":"copy"}: code

```
globalThis.runPureCalls = function (values) {
	const api = { method() {} };
	var first = /*#__PURE__*/ api.method(...values);
	var second = /*#__PURE__*/ api.method(...values);
};
globalThis.runRealCall = function (values) {
	const api = {
		method(iterator) {
			return iterator;
		}
	};
	var unused = /*#__PURE__*/ api.method(...values);
	var read = /*#__PURE__*/ api.method(...values);
	return read;
};
const values = {
	*[Symbol.iterator]() {
		console.log("spread");
		yield 7;
	}
};
globalThis.runPureCalls(values);
console.log(globalThis.runRealCall(values));

```
