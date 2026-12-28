## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,26] ,[26,27] name[28,31] )[31,32] {[33,34] var[36,39] name[40,48] =[49,50] [[51,52] ][52,53] ,[53,54] name[55,58] ,[58,59] name[60,63] ;[63,64] for[66,69] ([70,71] var[71,74] name[75,76] =[77,78] num[79,80] ;[80,81] name[82,83] </>/<=/>=[84,85] name[86,90] .[90,91] name[91,97] ;[97,98] name[99,100] ++/--[100,102] )[102,103] {[104,105] name[108,111] =[112,113] name[114,118] [[118,119] name[119,120] ][120,121] ;[121,122] name[125,128] =[129,130] {[131,132] name[133,143] :[143,144] {[145,146] }[146,147] }[148,149] ;[149,150] if[153,155] ([156,157] typeof[157,163] name[164,167] ==/!=/===/!==[168,171] string[172,180|173,179]="string" )[180,181] name[182,185] .[185,186] name[186,189] =[190,191] name[192,195] ;[195,196] else[199,203] if[204,206] ([207,208] name[208,211] .[211,212] name[212,215] )[215,216] {[217,218] name[222,225] ([225,226] name[226,229] ,[229,230] name[231,234] )[234,235] ;[235,236] name[240,243] =[244,245] name[246,249] .[249,250] name[250,253] ;[253,254] }[257,258] else[259,263] continue[264,272] ;[272,273] name[276,279] ([279,280] name[280,283] ,[283,284] name[285,288] )[288,289] ;[289,290] name[293,301] .[301,302] name[302,306] ([306,307] name[307,310] )[310,311] ;[311,312] }[314,315] return[317,323] name[324,332] ;[332,333] }[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body: FunctionDeclaration[0,335]
    id: Identifier[9,21] name="makeRequests"
    params[0]: Identifier[22,26] name="urls"
    params[1]: Identifier[28,31] name="mix"
    body: BlockStatement[33,335]
      body[0]: VariableDeclaration[36,64] kind="var"
        declarations[0]: VariableDeclarator[40,53]
          id: Identifier[40,48] name="requests"
          init: ArrayExpression[51,53]
        declarations[1]: VariableDeclarator[55,58]
          id: Identifier[55,58] name="req"
        declarations[2]: VariableDeclarator[60,63]
          id: Identifier[60,63] name="url"
      body[1]: ForStatement[66,315]
        init: VariableDeclaration[71,80] kind="var"
          declarations: VariableDeclarator[75,80]
            id: Identifier[75,76] name="i"
            init: Literal[79,80] value=0 raw="0"
        test: BinaryExpression[82,97] operator="<"
          left: Identifier[82,83] name="i"
          right: MemberExpression[86,97]
            object: Identifier[86,90] name="urls"
            property: Identifier[91,97] name="length"
        update: UpdateExpression[99,102] operator="++"
          argument: Identifier[99,100] name="i"
        body: BlockStatement[104,315]
          body[0]: ExpressionStatement[108,122]
            expression: AssignmentExpression[108,121] operator="="
              left: Identifier[108,111] name="url"
              right: MemberExpression[114,121] computed
                object: Identifier[114,118] name="urls"
                property: Identifier[119,120] name="i"
          body[1]: ExpressionStatement[125,150]
            expression: AssignmentExpression[125,149] operator="="
              left: Identifier[125,128] name="req"
              right: ObjectExpression[131,149]
                properties: Property[133,147] kind="init"
                  key: Identifier[133,143] name="attributes"
                  value: ObjectExpression[145,147]
          body[2]: IfStatement[153,273]
            test: BinaryExpression[157,180] operator="==="
              left: UnaryExpression[157,167] prefix operator="typeof"
                argument: Identifier[164,167] name="url"
              right: Literal[172,180] value="string" raw="\"string\""
            consequent: ExpressionStatement[182,196]
              expression: AssignmentExpression[182,195] operator="="
                left: MemberExpression[182,189]
                  object: Identifier[182,185] name="req"
                  property: Identifier[186,189] name="url"
                right: Identifier[192,195] name="url"
            alternate: IfStatement[204,273]
              test: MemberExpression[208,215]
                object: Identifier[208,211] name="url"
                property: Identifier[212,215] name="url"
              consequent: BlockStatement[217,258]
                body[0]: ExpressionStatement[222,236]
                  expression: CallExpression[222,235]
                    callee: Identifier[222,225] name="mix"
                    arguments[0]: Identifier[226,229] name="req"
                    arguments[1]: Identifier[231,234] name="url"
                body[1]: ExpressionStatement[240,254]
                  expression: AssignmentExpression[240,253] operator="="
                    left: Identifier[240,243] name="url"
                    right: MemberExpression[246,253]
                      object: Identifier[246,249] name="url"
                      property: Identifier[250,253] name="url"
              alternate: ContinueStatement[264,273]
          body[3]: ExpressionStatement[276,290]
            expression: CallExpression[276,289]
              callee: Identifier[276,279] name="mix"
              arguments[0]: Identifier[280,283] name="req"
              arguments[1]: Identifier[285,288] name="url"
          body[4]: ExpressionStatement[293,312]
            expression: CallExpression[293,311]
              callee: MemberExpression[293,306]
                object: Identifier[293,301] name="requests"
                property: Identifier[302,306] name="push"
              arguments: Identifier[307,310] name="req"
      body[2]: ReturnStatement[317,333]
        argument: Identifier[324,332] name="requests"
```

## prints {"mode":"beautify"}: code

```
function makeRequests(urls, mix) {
  var requests = [], req, url;
  for (var i = 0; i < urls.length; i++) {
    url = urls[i];
    req = { attributes: {} };
    if (typeof url === "string") req.url = url; else if (url.url) {
      mix(req, url);
      url = url.url;
    } else continue;
    mix(req, url);
    requests.push(req);
  }
  return requests;
}
```

## prints {"mode":"minify"}: code

```
function makeRequests(urls,mix){var requests=[],req,url;for(var i=0;i<urls.length;i++){url=urls[i];req={attributes:{}};if(typeof url==="string")req.url=url;else if(url.url){mix(req,url);url=url.url}else continue;mix(req,url);requests.push(req)}return requests}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function makeRequests(urls,mix){for(var requests=[],req,url,i=0;i<urls.length;i++){if(url=urls[i],req={attributes:{}},"string"==typeof url)req.url=url;else{if(!url.url)continue;mix(req,url),url=url.url}mix(req,url),requests.push(req)}return requests}
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
function makeRequests(urls,mix){for(var requests=[],req,url,i=0;i<urls.length;i++){url=urls[i];req={attributes:{}};if("string"==typeof url)req.url=url;else{if(!url.url)continue;mix(req,url),url=url.url}mix(req,url);requests.push(req)}return requests}
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function makeRequests(urls,mix){var requests=[],req,url;for(var i=0;i<urls.length;i++){url=urls[i];req={attributes:{}};if(typeof url==="string")req.url=url;else if(url.url){mix(req,url);url=url.url}else continue;mix(req,url);requests.push(req)}return requests}
```

## prints {"mode":"copy"}: code

```
function makeRequests(urls, mix) {
	var requests = [], req, url;
	for (var i = 0; i < urls.length; i++) {
		url = urls[i];
		req = { attributes: {} };
		if (typeof url === "string") req.url = url;
		else if (url.url) {
			mix(req, url);
			url = url.url;
		} else continue;
		mix(req, url);
		requests.push(req);
	}
	return requests;
}

```
