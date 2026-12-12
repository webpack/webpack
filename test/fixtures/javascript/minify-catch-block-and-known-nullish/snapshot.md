## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,13]=5n ;[13,14] name[15,18] name[19,26] =[27,28] null[29,33] ;[33,34] export[35,41] function[42,50] name[51,55] ([55,56] name[56,64] )[64,65] {[66,67] return[69,75] [[76,77] name[77,81] ??[82,84] name[85,93] ([93,94] )[94,95] ,[95,96] name[97,104] ??[105,107] name[108,116] ([116,117] )[117,118] ][118,119] ;[119,120] }[121,122] export[123,129] function[130,138] name[139,146] ([146,147] name[147,150] )[150,151] {[152,153] try[155,158] {[159,160] name[163,166] ([166,167] )[167,168] ;[168,169] }[171,172] catch[173,178] {[179,180] {[183,184] name[188,195] .[195,196] name[196,199] ([199,200] string[200,208|201,207]="failed" )[208,209] ;[209,210] }[213,214] }[216,217] }[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,236] ([236,237] ([237,238] )[238,239] =>[240,242] num[243,244] )[244,245] )[245,246] ;[246,247] name[248,255] ([255,256] ([256,257] )[257,258] =>[259,261] {[262,263] throw[265,270] num[271,272] ;[272,273] }[274,275] )[275,276] ;[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="size"
      init: Literal[11,13] value=5n raw="5n"
  body[1]: VariableDeclaration[15,34] kind="let"
    declarations: VariableDeclarator[19,33]
      id: Identifier[19,26] name="missing"
      init: Literal[29,33] raw="null"
  body[2]: ExportNamedDeclaration[35,122]
    declaration: FunctionDeclaration[42,122]
      id: Identifier[51,55] name="read"
      params: Identifier[56,64] name="fallback"
      body: BlockStatement[66,122]
        body: ReturnStatement[69,120]
          argument: ArrayExpression[76,119]
            elements[0]: LogicalExpression[77,95] operator="??"
              left: Identifier[77,81] name="size"
              right: CallExpression[85,95]
                callee: Identifier[85,93] name="fallback"
            elements[1]: LogicalExpression[97,118] operator="??"
              left: Identifier[97,104] name="missing"
              right: CallExpression[108,118]
                callee: Identifier[108,116] name="fallback"
  body[3]: ExportNamedDeclaration[123,219]
    declaration: FunctionDeclaration[130,219]
      id: Identifier[139,146] name="guarded"
      params: Identifier[147,150] name="run"
      body: BlockStatement[152,219]
        body: TryStatement[155,217]
          block: BlockStatement[159,172]
            body: ExpressionStatement[163,169]
              expression: CallExpression[163,168]
                callee: Identifier[163,166] name="run"
          handler: CatchClause[173,217]
            body: BlockStatement[179,217]
              body: BlockStatement[183,214]
                body: ExpressionStatement[188,210]
                  expression: CallExpression[188,209]
                    callee: MemberExpression[188,199]
                      object: Identifier[188,195] name="console"
                      property: Identifier[196,199] name="log"
                    arguments: Literal[200,208] value="failed" raw="\"failed\""
  body[4]: ExpressionStatement[220,247]
    expression: CallExpression[220,246]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments: CallExpression[232,245]
        callee: Identifier[232,236] name="read"
        arguments: ArrowFunctionExpression[237,244] expression
          body: Literal[243,244] value=1 raw="1"
  body[5]: ExpressionStatement[248,277]
    expression: CallExpression[248,276]
      callee: Identifier[248,255] name="guarded"
      arguments: ArrowFunctionExpression[256,275]
        body: BlockStatement[262,275]
          body: ThrowStatement[265,273]
            argument: Literal[271,272] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let size = 5n;
let missing = null;
export function read(fallback) {
  return [size ?? fallback(), missing ?? fallback()];
}
export function guarded(run) {
  try {
    run();
  } catch {
    {
      console.log("failed");
    }
  }
}
console.log(read(() => 1));
guarded(
  () => {
    throw 1;
  }
);
```

## prints {"mode":"minify"}: code

```
let size=5n;let missing=null;export function read(fallback){return[size??fallback(),missing??fallback()]}export function guarded(run){try{run()}catch{{console.log("failed")}}}console.log(read(()=>1));guarded(()=>{throw 1});
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let size=5n;export function read(fallback){return[size,fallback()]}export function guarded(run){try{run()}catch{console.log("failed")}}console.log(read(()=>1)),guarded(()=>{throw 1});
```

## prints {"mode":"copy"}: code

```
let size = 5n;
let missing = null;
export function read(fallback) {
	return [size ?? fallback(), missing ?? fallback()];
}
export function guarded(run) {
	try {
		run();
	} catch {
		{
			console.log("failed");
		}
	}
}
console.log(read(() => 1));
guarded(() => {
	throw 1;
});

```
