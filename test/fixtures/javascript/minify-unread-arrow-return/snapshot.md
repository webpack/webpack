## tokenizes: tokens

```
name[0,10] .[10,11] name[11,16] =[17,18] [[19,20] ][20,21] ;[21,22] name[23,33] .[33,34] name[34,39] =[40,41] name[42,52] .[52,53] name[53,58] .[58,59] name[59,63] .[63,64] name[64,68] ([68,69] name[69,79] .[79,80] name[80,85] )[85,86] ;[86,87] comment[88,164|90,164|88,90]// name[165,175] .[175,176] name[176,182] =[183,184] function[185,193] ([194,195] )[195,196] {[197,198] ([200,201] ([201,202] name[202,208] )[208,209] =>[210,212] {[213,214] return[217,223] name[224,234] .[234,235] name[235,240] ([240,241] string[241,248|242,247]="first" )[248,249] ;[249,250] }[252,253] )[253,254] ([254,255] {[255,256] name[257,263] :[263,264] num[265,266] }[267,268] )[268,269] ;[269,270] ([272,273] ([273,274] name[274,280] )[280,281] =>[282,284] {[285,286] name[289,299] .[299,300] name[300,305] ([305,306] string[306,314|307,313]="before" )[314,315] ;[315,316] return[319,325] name[326,336] .[336,337] name[337,342] ([342,343] string[343,350|344,349]="after" )[350,351] ;[351,352] }[354,355] )[355,356] ([356,357] function[357,365] ([366,367] )[367,368] {[369,370] }[370,371] )[371,372] ;[372,373] const[375,380] name[381,385] =[386,387] ([388,389] ([389,390] name[390,396] )[396,397] =>[398,400] {[401,402] const[405,410] name[411,415] =[416,417] name[418,424] ;[424,425] return[428,434] name[435,445] .[445,446] name[446,451] ([451,452] string[452,458|453,457]="kept" )[458,459] ;[459,460] }[462,463] )[463,464] ([464,465] {[465,466] name[467,473] :[473,474] num[475,476] }[477,478] )[478,479] ;[479,480] }[481,482] ;[482,483] name[484,491] .[491,492] name[492,495] ([495,496] name[496,500] .[500,501] name[501,510] ([510,511] [[511,512] name[512,522] .[522,523] name[523,529] ([529,530] num[530,531] )[531,532] ,[532,533] name[534,544] .[544,545] name[545,550] ][550,551] )[551,552] )[552,553] ;[553,554] end=555
```

## parses: tree

```
Program[0,555] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: MemberExpression[0,16]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,16] name="order"
      right: ArrayExpression[19,21]
  body[1]: ExpressionStatement[23,87]
    expression: AssignmentExpression[23,86] operator="="
      left: MemberExpression[23,39]
        object: Identifier[23,33] name="globalThis"
        property: Identifier[34,39] name="track"
      right: CallExpression[42,86]
        callee: MemberExpression[42,68]
          object: MemberExpression[42,63]
            object: MemberExpression[42,58]
              object: Identifier[42,52] name="globalThis"
              property: Identifier[53,58] name="order"
            property: Identifier[59,63] name="push"
          property: Identifier[64,68] name="bind"
        arguments: MemberExpression[69,85]
          object: Identifier[69,79] name="globalThis"
          property: Identifier[80,85] name="order"
  body[2]: ExpressionStatement[165,483]
    expression: AssignmentExpression[165,482] operator="="
      left: MemberExpression[165,182]
        object: Identifier[165,175] name="globalThis"
        property: Identifier[176,182] name="unread"
      right: FunctionExpression[185,482]
        body: BlockStatement[197,482]
          body[0]: ExpressionStatement[200,270]
            expression: CallExpression[200,269]
              callee: ArrowFunctionExpression[201,253]
                params: Identifier[202,208] name="passed"
                body: BlockStatement[213,253]
                  body: ReturnStatement[217,250]
                    argument: CallExpression[224,249]
                      callee: MemberExpression[224,240]
                        object: Identifier[224,234] name="globalThis"
                        property: Identifier[235,240] name="track"
                      arguments: Literal[241,248] value="first" raw="\"first\""
              arguments: ObjectExpression[255,268]
                properties: Property[257,266] kind="init"
                  key: Identifier[257,263] name="passed"
                  value: Literal[265,266] value=1 raw="1"
          body[1]: ExpressionStatement[272,373]
            expression: CallExpression[272,372]
              callee: ArrowFunctionExpression[273,355]
                params: Identifier[274,280] name="passed"
                body: BlockStatement[285,355]
                  body[0]: ExpressionStatement[289,316]
                    expression: CallExpression[289,315]
                      callee: MemberExpression[289,305]
                        object: Identifier[289,299] name="globalThis"
                        property: Identifier[300,305] name="track"
                      arguments: Literal[306,314] value="before" raw="\"before\""
                  body[1]: ReturnStatement[319,352]
                    argument: CallExpression[326,351]
                      callee: MemberExpression[326,342]
                        object: Identifier[326,336] name="globalThis"
                        property: Identifier[337,342] name="track"
                      arguments: Literal[343,350] value="after" raw="\"after\""
              arguments: FunctionExpression[357,371]
                body: BlockStatement[369,371]
          body[2]: VariableDeclaration[375,480] kind="const"
            declarations: VariableDeclarator[381,479]
              id: Identifier[381,385] name="kept"
              init: CallExpression[388,479]
                callee: ArrowFunctionExpression[389,463]
                  params: Identifier[390,396] name="passed"
                  body: BlockStatement[401,463]
                    body[0]: VariableDeclaration[405,425] kind="const"
                      declarations: VariableDeclarator[411,424]
                        id: Identifier[411,415] name="copy"
                        init: Identifier[418,424] name="passed"
                    body[1]: ReturnStatement[428,460]
                      argument: CallExpression[435,459]
                        callee: MemberExpression[435,451]
                          object: Identifier[435,445] name="globalThis"
                          property: Identifier[446,451] name="track"
                        arguments: Literal[452,458] value="kept" raw="\"kept\""
                arguments: ObjectExpression[465,478]
                  properties: Property[467,476] kind="init"
                    key: Identifier[467,473] name="passed"
                    value: Literal[475,476] value=1 raw="1"
  body[3]: ExpressionStatement[484,554]
    expression: CallExpression[484,553]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments: CallExpression[496,552]
        callee: MemberExpression[496,510]
          object: Identifier[496,500] name="JSON"
          property: Identifier[501,510] name="stringify"
        arguments: ArrayExpression[511,551]
          elements[0]: CallExpression[512,532]
            callee: MemberExpression[512,529]
              object: Identifier[512,522] name="globalThis"
              property: Identifier[523,529] name="unread"
            arguments: Literal[530,531] value=1 raw="1"
          elements[1]: MemberExpression[534,550]
            object: Identifier[534,544] name="globalThis"
            property: Identifier[545,550] name="order"
```

## prints {"mode":"beautify"}: code

```
globalThis.order = [];
globalThis.track = globalThis.order.push.bind(globalThis.order);
globalThis.unread = function () {
  ((passed) => globalThis.track("first"))({ passed: 1 });
  (
    (passed) => {
      globalThis.track("before");
      return globalThis.track("after");
    }
  )(function () {});
  const kept =
    (
      (passed) => {
        const copy = passed;
        return globalThis.track("kept");
      }
    )({ passed: 1 });
};
console.log(JSON.stringify([globalThis.unread(1), globalThis.order]));
```

## prints {"mode":"minify"}: code

```
globalThis.order=[];globalThis.track=globalThis.order.push.bind(globalThis.order);globalThis.unread=function(){(passed=>globalThis.track("first"))({passed:1});(passed=>{globalThis.track("before");return globalThis.track("after")})(function(){});const kept=(passed=>{const copy=passed;return globalThis.track("kept")})({passed:1})};console.log(JSON.stringify([globalThis.unread(1),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.order=[],globalThis.track=globalThis.order.push.bind(globalThis.order),globalThis.unread=function(){globalThis.track("first"),globalThis.track("before"),globalThis.track("after"),globalThis.track("kept")},console.log(JSON.stringify([globalThis.unread(1),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.order=[],globalThis.track=globalThis.order.push.bind(globalThis.order),globalThis.unread=function(){globalThis.track("first"),globalThis.track("before"),globalThis.track("after"),globalThis.track("kept")},console.log(JSON.stringify([globalThis.unread(1),globalThis.order]));
```

## prints {"mode":"copy"}: code

```
globalThis.order = [];
globalThis.track = globalThis.order.push.bind(globalThis.order);
// Nothing reads what these calls return, but the value returned still runs.
globalThis.unread = function () {
	((passed) => {
		return globalThis.track("first");
	})({ passed: 1 });
	((passed) => {
		globalThis.track("before");
		return globalThis.track("after");
	})(function () {});
	const kept = ((passed) => {
		const copy = passed;
		return globalThis.track("kept");
	})({ passed: 1 });
};
console.log(JSON.stringify([globalThis.unread(1), globalThis.order]));

```
