## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,44] ([44,45] )[45,46] {[47,48] const[50,55] name[56,59] =[60,61] [[62,63] ][63,64] ;[64,65] ([67,68] function[68,76] ([77,78] )[78,79] {[80,81] name[84,87] name[88,105] =[106,107] num[108,109] ;[109,110] name[113,130] ++/--[130,132] ;[132,133] name[136,139] .[139,140] name[140,144] ([144,145] string[145,163|146,162]="second-chunk-ran" )[163,164] ;[164,165] }[167,168] )[168,169] ([169,170] )[170,171] ;[171,172] return[174,180] name[181,184] ;[184,185] }[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body: ExportDefaultDeclaration[0,187]
    declaration: FunctionDeclaration[15,187]
      id: Identifier[24,44] name="runSecondChunkUpdate"
      body: BlockStatement[47,187]
        body[0]: VariableDeclaration[50,65] kind="const"
          declarations: VariableDeclarator[56,64]
            id: Identifier[56,59] name="log"
            init: ArrayExpression[62,64]
        body[1]: ExpressionStatement[67,172]
          expression: CallExpression[67,171]
            callee: FunctionExpression[68,168]
              body: BlockStatement[80,168]
                body[0]: VariableDeclaration[84,110] kind="let"
                  declarations: VariableDeclarator[88,109]
                    id: Identifier[88,105] name="secondChunkUpdate"
                    init: Literal[108,109] value=1 raw="1"
                body[1]: ExpressionStatement[113,133]
                  expression: UpdateExpression[113,132] operator="++"
                    argument: Identifier[113,130] name="secondChunkUpdate"
                body[2]: ExpressionStatement[136,165]
                  expression: CallExpression[136,164]
                    callee: MemberExpression[136,144]
                      object: Identifier[136,139] name="log"
                      property: Identifier[140,144] name="push"
                    arguments: Literal[145,163] value="second-chunk-ran" raw="\"second-chunk-ran\""
        body[2]: ReturnStatement[174,185]
          argument: Identifier[181,184] name="log"
```

## prints {"mode":"beautify"}: code

```
export default function runSecondChunkUpdate() {
  const log = [];
  (
    function () {
      let secondChunkUpdate = 1;
      secondChunkUpdate++;
      log.push("second-chunk-ran");
    }
  )();
  return log;
}
```

## prints {"mode":"minify"}: code

```
export default function runSecondChunkUpdate(){const log=[];(function(){let secondChunkUpdate=1;secondChunkUpdate++;log.push("second-chunk-ran")})();return log}
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"sequences":true,"side_effects":true,"toplevel":true,"unused":true},"mangle":false}: code

```
export default function runSecondChunkUpdate(){let log=[];return log.push("second-chunk-ran"),log}
```

## prints {"mode":"copy"}: code

```
export default function runSecondChunkUpdate() {
	const log = [];
	(function () {
		let secondChunkUpdate = 1;
		secondChunkUpdate++;
		log.push("second-chunk-ran");
	})();
	return log;
}

```
