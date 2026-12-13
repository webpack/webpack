## tokenizes: tokens

```
name[0,3] name[4,8] ;[8,9] const[10,15] name[16,23] =[24,25] name[26,35] ;[35,36] export[37,43] function[44,52] name[53,57] ([57,58] )[58,59] {[60,61] name[63,67] ?.[67,69] name[69,72] ([72,73] )[73,74] ;[74,75] return[77,83] name[84,88] ==/!=/===/!==[89,92] void[93,97] num[98,99] ;[99,100] }[101,102] export[103,109] function[110,118] name[119,123] ([123,124] name[124,127] )[127,128] {[129,130] name[132,135] ([135,136] name[136,143] )[143,144] ;[144,145] }[146,147] name[148,153] ([153,154] )[154,155] ;[155,156] name[157,160] name[161,165] ;[165,166] export[167,173] function[174,182] name[183,188] ([188,189] )[189,190] {[191,192] try[194,197] {[198,199] return[202,208] name[209,213] ;[213,214] }[216,217] catch[218,223] ([224,225] name[225,230] )[230,231] {[232,233] return[236,242] name[243,248] .[248,249] name[249,253] ;[253,254] }[256,257] }[258,259] name[260,267] .[267,268] name[268,271] ([271,272] name[272,276] ([276,277] )[277,278] ,[278,279] name[280,284] ([284,285] name[285,292] .[292,293] name[293,296] )[296,297] ,[297,298] name[299,304] ([304,305] )[305,306] )[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="let"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="slot"
  body[1]: VariableDeclaration[10,36] kind="const"
    declarations: VariableDeclarator[16,35]
      id: Identifier[16,23] name="missing"
      init: Identifier[26,35] name="undefined"
  body[2]: ExportNamedDeclaration[37,102]
    declaration: FunctionDeclaration[44,102]
      id: Identifier[53,57] name="call"
      body: BlockStatement[60,102]
        body[0]: ExpressionStatement[63,75]
          expression: ChainExpression[63,74]
            expression: CallExpression[63,74]
              callee: MemberExpression[63,72] optional
                object: Identifier[63,67] name="slot"
                property: Identifier[69,72] name="run"
        body[1]: ReturnStatement[77,100]
          argument: BinaryExpression[84,99] operator="==="
            left: Identifier[84,88] name="slot"
            right: UnaryExpression[93,99] prefix operator="void"
              argument: Literal[98,99] value=0 raw="0"
  body[3]: ExportNamedDeclaration[103,147]
    declaration: FunctionDeclaration[110,147]
      id: Identifier[119,123] name="pass"
      params: Identifier[124,127] name="log"
      body: BlockStatement[129,147]
        body: ExpressionStatement[132,145]
          expression: CallExpression[132,144]
            callee: Identifier[132,135] name="log"
            arguments: Identifier[136,143] name="missing"
  body[4]: ExpressionStatement[148,156]
    expression: CallExpression[148,155]
      callee: Identifier[148,153] name="early"
  body[5]: VariableDeclaration[157,166] kind="let"
    declarations: VariableDeclarator[161,165]
      id: Identifier[161,165] name="late"
  body[6]: ExportNamedDeclaration[167,259]
    declaration: FunctionDeclaration[174,259]
      id: Identifier[183,188] name="early"
      body: BlockStatement[191,259]
        body: TryStatement[194,257]
          block: BlockStatement[198,217]
            body: ReturnStatement[202,214]
              argument: Identifier[209,213] name="late"
          handler: CatchClause[218,257]
            param: Identifier[225,230] name="error"
            body: BlockStatement[232,257]
              body: ReturnStatement[236,254]
                argument: MemberExpression[243,253]
                  object: Identifier[243,248] name="error"
                  property: Identifier[249,253] name="name"
  body[7]: ExpressionStatement[260,308]
    expression: CallExpression[260,307]
      callee: MemberExpression[260,271]
        object: Identifier[260,267] name="console"
        property: Identifier[268,271] name="log"
      arguments[0]: CallExpression[272,278]
        callee: Identifier[272,276] name="call"
      arguments[1]: CallExpression[280,297]
        callee: Identifier[280,284] name="pass"
        arguments: MemberExpression[285,296]
          object: Identifier[285,292] name="console"
          property: Identifier[293,296] name="log"
      arguments[2]: CallExpression[299,306]
        callee: Identifier[299,304] name="early"
```

## prints {"mode":"beautify"}: code

```
let slot;
const missing = undefined;
export function call() {
  slot?.run();
  return slot === void 0;
}
export function pass(log) {
  log(missing);
}
early();
let late;
export function early() {
  try {
    return late;
  } catch (error) {
    return error.name;
  }
}
console.log(call(), pass(console.log), early());
```

## prints {"mode":"minify"}: code

```
let slot;const missing=undefined;export function call(){slot?.run();return slot===void 0}export function pass(log){log(missing)}early();let late;export function early(){try{return late}catch(error){return error.name}}console.log(call(),pass(console.log),early());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function call(){return!0}export function pass(log){log(void 0)}early();let late;export function early(){try{return late}catch(error){return error.name}}console.log(call(),pass(console.log),early());
```

## prints {"mode":"copy"}: code

```
let slot;
const missing = undefined;
export function call() {
	slot?.run();
	return slot === void 0;
}
export function pass(log) {
	log(missing);
}
early();
let late;
export function early() {
	try {
		return late;
	} catch (error) {
		return error.name;
	}
}
console.log(call(), pass(console.log), early());

```
