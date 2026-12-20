## tokenizes: tokens

```
try[0,3] {[4,5] name[7,11] .[11,12] name[12,15] ([15,16] ...[16,19] null[19,23] )[23,24] ;[24,25] }[26,27] catch[28,33] ([34,35] name[35,40] )[40,41] {[42,43] name[45,52] .[52,53] name[53,56] ([56,57] name[57,62] .[62,63] name[63,67] )[67,68] ;[68,69] }[70,71] try[72,75] {[76,77] ([79,80] {[80,81] name[84,87] name[88,94] ([94,95] )[95,96] {[97,98] name[102,109] .[109,110] name[110,113] ([113,114] string[114,122|115,121]="getter" )[122,123] ;[123,124] return[128,134] name[135,139] .[139,140] name[140,143] ;[143,144] }[147,148] }[150,151] )[151,152] .[152,153] name[153,159] ([159,160] ...[160,163] null[163,167] )[167,168] ;[168,169] }[170,171] catch[172,177] ([178,179] name[179,184] )[184,185] {[186,187] name[189,196] .[196,197] name[197,200] ([200,201] name[201,206] .[206,207] name[207,211] )[211,212] ;[212,213] }[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body[0]: TryStatement[0,71]
    block: BlockStatement[4,27]
      body: ExpressionStatement[7,25]
        expression: CallExpression[7,24]
          callee: MemberExpression[7,15]
            object: Identifier[7,11] name="Math"
            property: Identifier[12,15] name="max"
          arguments: SpreadElement[16,23]
            argument: Literal[19,23] raw="null"
    handler: CatchClause[28,71]
      param: Identifier[35,40] name="error"
      body: BlockStatement[42,71]
        body: ExpressionStatement[45,69]
          expression: CallExpression[45,68]
            callee: MemberExpression[45,56]
              object: Identifier[45,52] name="console"
              property: Identifier[53,56] name="log"
            arguments: MemberExpression[57,67]
              object: Identifier[57,62] name="error"
              property: Identifier[63,67] name="name"
  body[1]: TryStatement[72,215]
    block: BlockStatement[76,171]
      body: ExpressionStatement[79,169]
        expression: CallExpression[79,168]
          callee: MemberExpression[79,159]
            object: ObjectExpression[80,151]
              properties: Property[84,148] kind="get"
                key: Identifier[88,94] name="method"
                value: FunctionExpression[94,148]
                  body: BlockStatement[97,148]
                    body[0]: ExpressionStatement[102,124]
                      expression: CallExpression[102,123]
                        callee: MemberExpression[102,113]
                          object: Identifier[102,109] name="console"
                          property: Identifier[110,113] name="log"
                        arguments: Literal[114,122] value="getter" raw="\"getter\""
                    body[1]: ReturnStatement[128,144]
                      argument: MemberExpression[135,143]
                        object: Identifier[135,139] name="Math"
                        property: Identifier[140,143] name="max"
            property: Identifier[153,159] name="method"
          arguments: SpreadElement[160,167]
            argument: Literal[163,167] raw="null"
    handler: CatchClause[172,215]
      param: Identifier[179,184] name="error"
      body: BlockStatement[186,215]
        body: ExpressionStatement[189,213]
          expression: CallExpression[189,212]
            callee: MemberExpression[189,200]
              object: Identifier[189,196] name="console"
              property: Identifier[197,200] name="log"
            arguments: MemberExpression[201,211]
              object: Identifier[201,206] name="error"
              property: Identifier[207,211] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  Math.max(...null);
} catch (error) {
  console.log(error.name);
}
try {
  (
    {
      get method() {
        console.log("getter");
        return Math.max;
      }
    }
  ).method(...null);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
try{Math.max(...null)}catch(error){console.log(error.name)}try{({get method(){console.log("getter");return Math.max}}).method(...null)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{[...null]}catch(error){console.log(error.name)}try{({get method(){return console.log("getter"),Math.max}}).method(...null)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
try {
	Math.max(...null);
} catch (error) {
	console.log(error.name);
}
try {
	({
		get method() {
			console.log("getter");
			return Math.max;
		}
	}).method(...null);
} catch (error) {
	console.log(error.name);
}

```
