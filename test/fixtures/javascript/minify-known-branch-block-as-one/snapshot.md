## tokenizes: tokens

```
function[0,8] name[9,25] ([25,26] name[26,32] ,[32,33] name[34,44] )[44,45] {[46,47] if[49,51] ([52,53] name[53,59] .[59,60] name[60,65] ==/!=/===/!==[66,69] name[70,80] .[80,81] name[81,82] )[82,83] {[84,85] if[88,90] ([91,92] true[92,96] )[96,97] {[98,99] name[103,110] .[110,111] name[111,114] ([114,115] string[115,158|116,157]="WARNING: canvas-size needs to be adjusted" )[158,159] ;[159,160] }[163,164] name[167,173] .[173,174] name[174,179] =[180,181] name[182,192] .[192,193] name[193,194] ;[194,195] }[197,198] }[199,200] function[201,209] name[210,219] ([219,220] name[220,226] ,[226,227] name[228,233] )[233,234] {[235,236] if[238,240] ([241,242] name[242,248] .[248,249] name[249,254] )[254,255] {[256,257] if[260,262] ([263,264] true[264,268] )[268,269] {[270,271] if[275,277] ([278,279] name[279,284] )[284,285] name[286,292] .[292,293] name[293,299] =[300,301] num[302,303] ;[303,304] }[307,308] }[310,311] else[312,316] {[317,318] name[321,327] .[327,328] name[328,333] =[334,335] num[336,337] ;[337,338] }[340,341] }[342,343] name[344,350] .[350,351] name[351,358] =[359,360] {[361,362] name[363,379] ,[379,380] name[381,390] }[391,392] ;[392,393] end=394
```

## parses: tree

```
Program[0,394] sourceType="module"
  body[0]: FunctionDeclaration[0,200]
    id: Identifier[9,25] name="adjustCanvasSize"
    params[0]: Identifier[26,32] name="canvas"
    params[1]: Identifier[34,44] name="targetSize"
    body: BlockStatement[46,200]
      body: IfStatement[49,198]
        test: BinaryExpression[53,82] operator="!=="
          left: MemberExpression[53,65]
            object: Identifier[53,59] name="canvas"
            property: Identifier[60,65] name="width"
          right: MemberExpression[70,82]
            object: Identifier[70,80] name="targetSize"
            property: Identifier[81,82] name="x"
        consequent: BlockStatement[84,198]
          body[0]: IfStatement[88,164]
            test: Literal[92,96] value=true raw="true"
            consequent: BlockStatement[98,164]
              body: ExpressionStatement[103,160]
                expression: CallExpression[103,159]
                  callee: MemberExpression[103,114]
                    object: Identifier[103,110] name="console"
                    property: Identifier[111,114] name="log"
                  arguments: Literal[115,158] value="WARNING: canvas-size needs to be adjusted" raw="\"WARNING: canvas-size needs to be adjusted\""
          body[1]: ExpressionStatement[167,195]
            expression: AssignmentExpression[167,194] operator="="
              left: MemberExpression[167,179]
                object: Identifier[167,173] name="canvas"
                property: Identifier[174,179] name="width"
              right: MemberExpression[182,194]
                object: Identifier[182,192] name="targetSize"
                property: Identifier[193,194] name="x"
  body[1]: FunctionDeclaration[201,343]
    id: Identifier[210,219] name="keepsElse"
    params[0]: Identifier[220,226] name="canvas"
    params[1]: Identifier[228,233] name="check"
    body: BlockStatement[235,343]
      body: IfStatement[238,341]
        test: MemberExpression[242,254]
          object: Identifier[242,248] name="canvas"
          property: Identifier[249,254] name="width"
        consequent: BlockStatement[256,311]
          body: IfStatement[260,308]
            test: Literal[264,268] value=true raw="true"
            consequent: BlockStatement[270,308]
              body: IfStatement[275,304]
                test: Identifier[279,284] name="check"
                consequent: ExpressionStatement[286,304]
                  expression: AssignmentExpression[286,303] operator="="
                    left: MemberExpression[286,299]
                      object: Identifier[286,292] name="canvas"
                      property: Identifier[293,299] name="height"
                    right: Literal[302,303] value=1 raw="1"
        alternate: BlockStatement[317,341]
          body: ExpressionStatement[321,338]
            expression: AssignmentExpression[321,337] operator="="
              left: MemberExpression[321,333]
                object: Identifier[321,327] name="canvas"
                property: Identifier[328,333] name="width"
              right: Literal[336,337] value=2 raw="2"
  body[2]: ExpressionStatement[344,393]
    expression: AssignmentExpression[344,392] operator="="
      left: MemberExpression[344,358]
        object: Identifier[344,350] name="module"
        property: Identifier[351,358] name="exports"
      right: ObjectExpression[361,392]
        properties[0]: Property[363,379] shorthand kind="init"
          key: Identifier[363,379] name="adjustCanvasSize"
          value: Identifier[363,379] name="adjustCanvasSize"
        properties[1]: Property[381,390] shorthand kind="init"
          key: Identifier[381,390] name="keepsElse"
          value: Identifier[381,390] name="keepsElse"
```

## prints {"mode":"beautify"}: code

```
function adjustCanvasSize(canvas, targetSize) {
  if (canvas.width !== targetSize.x) {
    if (true) {
      console.log("WARNING: canvas-size needs to be adjusted");
    }
    canvas.width = targetSize.x;
  }
}
function keepsElse(canvas, check) {
  if (canvas.width) {
    if (true) {
      if (check) canvas.height = 1;
    }
  } else {
    canvas.width = 2;
  }
}
module.exports = { adjustCanvasSize: adjustCanvasSize, keepsElse: keepsElse };
```

## prints {"mode":"minify"}: code

```
function adjustCanvasSize(canvas,targetSize){if(canvas.width!==targetSize.x){if(true){console.log("WARNING: canvas-size needs to be adjusted")}canvas.width=targetSize.x}}function keepsElse(canvas,check){if(canvas.width){if(true){if(check)canvas.height=1}}else{canvas.width=2}}module.exports={adjustCanvasSize:adjustCanvasSize,keepsElse:keepsElse};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function adjustCanvasSize(canvas,targetSize){if(canvas.width!==targetSize.x)console.log("WARNING: canvas-size needs to be adjusted"),canvas.width=targetSize.x}function keepsElse(canvas,check){if(canvas.width){if(check)canvas.height=1}else canvas.width=2}module.exports={adjustCanvasSize:adjustCanvasSize,keepsElse:keepsElse};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function adjustCanvasSize(canvas,targetSize){if(canvas.width!==targetSize.x)console.log(`WARNING: canvas-size needs to be adjusted`),canvas.width=targetSize.x}function keepsElse(canvas,check){if(canvas.width){if(check)canvas.height=1}else canvas.width=2}module.exports={adjustCanvasSize,keepsElse};
```

## prints {"mode":"copy"}: code

```
function adjustCanvasSize(canvas, targetSize) {
	if (canvas.width !== targetSize.x) {
		if (true) {
			console.log("WARNING: canvas-size needs to be adjusted");
		}
		canvas.width = targetSize.x;
	}
}
function keepsElse(canvas, check) {
	if (canvas.width) {
		if (true) {
			if (check) canvas.height = 1;
		}
	} else {
		canvas.width = 2;
	}
}
module.exports = { adjustCanvasSize, keepsElse };

```
