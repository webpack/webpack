## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,37] =[38,39] {[40,41] name[45,48] name[49,54] ([54,55] )[55,56] {[57,58] return[63,69] name[70,74] ;[74,75] }[79,80] ,[80,81] name[85,89] :[89,90] num[91,92] }[95,96] ,[96,97] name[100,105] =[106,107] name[108,123] .[123,124] name[124,129] ,[129,130] name[133,137] =[138,139] name[140,155] .[155,156] name[156,160] ;[160,161] return[163,169] [[170,171] name[171,176] ,[176,177] name[178,182] ,[182,183] name[184,199] .[199,200] name[200,204] ][204,205] ;[205,206] }[207,208] name[209,216] .[216,217] name[217,220] ([220,221] name[221,224] ([224,225] )[225,226] )[226,227] ;[227,228] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body[0]: FunctionDeclaration[0,208]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,208]
      body[0]: VariableDeclaration[18,161] kind="var"
        declarations[0]: VariableDeclarator[22,96]
          id: Identifier[22,37] name="temporaryResult"
          init: ObjectExpression[40,96]
            properties[0]: Property[45,80] kind="get"
              key: Identifier[49,54] name="first"
              value: FunctionExpression[54,80]
                body: BlockStatement[57,80]
                  body: ReturnStatement[63,75]
                    argument: Identifier[70,74] name="last"
            properties[1]: Property[85,92] kind="init"
              key: Identifier[85,89] name="last"
              value: Literal[91,92] value=4 raw="4"
        declarations[1]: VariableDeclarator[100,129]
          id: Identifier[100,105] name="first"
          init: MemberExpression[108,129]
            object: Identifier[108,123] name="temporaryResult"
            property: Identifier[124,129] name="first"
        declarations[2]: VariableDeclarator[133,160]
          id: Identifier[133,137] name="last"
          init: MemberExpression[140,160]
            object: Identifier[140,155] name="temporaryResult"
            property: Identifier[156,160] name="last"
      body[1]: ReturnStatement[163,206]
        argument: ArrayExpression[170,205]
          elements[0]: Identifier[171,176] name="first"
          elements[1]: Identifier[178,182] name="last"
          elements[2]: MemberExpression[184,204]
            object: Identifier[184,199] name="temporaryResult"
            property: Identifier[200,204] name="last"
  body[1]: ExpressionStatement[209,228]
    expression: CallExpression[209,227]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments: CallExpression[221,226]
        callee: Identifier[221,224] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var temporaryResult = {
    get first() {
      return last;
    },
    last: 4,
  },
  first = temporaryResult.first,
  last = temporaryResult.last;
  return [first, last, temporaryResult.last];
}
console.log(run());
```

## prints {"mode":"minify"}: code

```
function run(){var temporaryResult={get first(){return last},last:4},first=temporaryResult.first,last=temporaryResult.last;return[first,last,temporaryResult.last]}console.log(run());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function run(){var temporaryResult={get first(){return last},last:4},first=temporaryResult.first,last=temporaryResult.last;return[first,last,temporaryResult.last]}console.log(run());
```

## prints {"mode":"copy"}: code

```
function run() {
	var temporaryResult = {
			get first() {
				return last;
			},
			last: 4
		},
		first = temporaryResult.first,
		last = temporaryResult.last;
	return [first, last, temporaryResult.last];
}
console.log(run());

```
