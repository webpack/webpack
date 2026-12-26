## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] return[19,25] {[26,27] name[30,33] name[34,39] ([39,40] )[40,41] {[42,43] name[47,54] .[54,55] name[55,58] ([58,59] num[59,60] )[60,61] ;[61,62] return[66,72] num[73,74] ;[74,75] }[78,79] ,[79,80] name[83,86] name[87,91] ([91,92] )[92,93] {[94,95] name[99,106] .[106,107] name[107,110] ([110,111] num[111,112] )[112,113] ;[113,114] return[118,124] num[125,126] ;[126,127] }[130,131] }[133,134] ;[134,135] }[136,137] function[138,146] name[147,150] ([150,151] )[151,152] {[153,154] var[156,159] name[160,175] =[176,177] name[178,182] ([182,183] )[183,184] ,[184,185] name[188,193] =[194,195] name[196,211] .[211,212] name[212,217] ,[217,218] name[221,225] =[226,227] name[228,243] .[243,244] name[244,248] ;[248,249] return[251,257] name[258,263] +/-[264,265] name[266,270] ;[270,271] }[272,273] name[274,281] .[281,282] name[282,285] ([285,286] name[286,289] ([289,290] )[290,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: FunctionDeclaration[0,137]
    id: Identifier[9,13] name="load"
    body: BlockStatement[16,137]
      body: ReturnStatement[19,135]
        argument: ObjectExpression[26,134]
          properties[0]: Property[30,79] kind="get"
            key: Identifier[34,39] name="first"
            value: FunctionExpression[39,79]
              body: BlockStatement[42,79]
                body[0]: ExpressionStatement[47,62]
                  expression: CallExpression[47,61]
                    callee: MemberExpression[47,58]
                      object: Identifier[47,54] name="console"
                      property: Identifier[55,58] name="log"
                    arguments: Literal[59,60] value=1 raw="1"
                body[1]: ReturnStatement[66,75]
                  argument: Literal[73,74] value=3 raw="3"
          properties[1]: Property[83,131] kind="get"
            key: Identifier[87,91] name="last"
            value: FunctionExpression[91,131]
              body: BlockStatement[94,131]
                body[0]: ExpressionStatement[99,114]
                  expression: CallExpression[99,113]
                    callee: MemberExpression[99,110]
                      object: Identifier[99,106] name="console"
                      property: Identifier[107,110] name="log"
                    arguments: Literal[111,112] value=2 raw="2"
                body[1]: ReturnStatement[118,127]
                  argument: Literal[125,126] value=4 raw="4"
  body[1]: FunctionDeclaration[138,273]
    id: Identifier[147,150] name="run"
    body: BlockStatement[153,273]
      body[0]: VariableDeclaration[156,249] kind="var"
        declarations[0]: VariableDeclarator[160,184]
          id: Identifier[160,175] name="temporaryResult"
          init: CallExpression[178,184]
            callee: Identifier[178,182] name="load"
        declarations[1]: VariableDeclarator[188,217]
          id: Identifier[188,193] name="first"
          init: MemberExpression[196,217]
            object: Identifier[196,211] name="temporaryResult"
            property: Identifier[212,217] name="first"
        declarations[2]: VariableDeclarator[221,248]
          id: Identifier[221,225] name="last"
          init: MemberExpression[228,248]
            object: Identifier[228,243] name="temporaryResult"
            property: Identifier[244,248] name="last"
      body[1]: ReturnStatement[251,271]
        argument: BinaryExpression[258,270] operator="+"
          left: Identifier[258,263] name="first"
          right: Identifier[266,270] name="last"
  body[2]: ExpressionStatement[274,293]
    expression: CallExpression[274,292]
      callee: MemberExpression[274,285]
        object: Identifier[274,281] name="console"
        property: Identifier[282,285] name="log"
      arguments: CallExpression[286,291]
        callee: Identifier[286,289] name="run"
```

## prints {"mode":"beautify"}: code

```
function load() {
  return {
    get first() {
      console.log(1);
      return 3;
    },
    get last() {
      console.log(2);
      return 4;
    },
  };
}
function run() {
  var temporaryResult = load(),
  first = temporaryResult.first,
  last = temporaryResult.last;
  return first + last;
}
console.log(run());
```

## prints {"mode":"minify"}: code

```
function load(){return{get first(){console.log(1);return 3},get last(){console.log(2);return 4}}}function run(){var temporaryResult=load(),first=temporaryResult.first,last=temporaryResult.last;return first+last}console.log(run());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function load(){return{get first(){return console.log(1),3},get last(){return console.log(2),4}}}function run(){var last=load(),first=last.first,last=last.last;return first+last}console.log(run());
```

## prints {"mode":"copy"}: code

```
function load() {
	return {
		get first() {
			console.log(1);
			return 3;
		},
		get last() {
			console.log(2);
			return 4;
		}
	};
}
function run() {
	var temporaryResult = load(),
		first = temporaryResult.first,
		last = temporaryResult.last;
	return first + last;
}
console.log(run());

```
