## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,30] ([30,31] name[31,36] )[36,37] {[38,39] var[41,44] name[45,50] =[51,52] !/~[53,54] name[54,59] ;[59,60] name[62,65] name[66,73] =[74,75] void[76,80] name[81,86] ;[86,87] name[89,92] .[92,93] name[93,97] ([97,98] typeof[98,104] name[105,112] )[112,113] ;[113,114] name[116,121] ;[121,122] }[123,124] function[125,133] name[134,141] ([141,142] name[142,147] )[147,148] {[149,150] if[152,154] ([155,156] ([159,160] ([160,161] )[161,162] =>[163,165] {[166,167] var[171,174] name[175,180] =[181,182] !/~[183,184] name[184,189] ;[189,190] name[194,197] name[198,205] =[206,207] void[208,212] name[213,218] ;[218,219] name[223,226] .[226,227] name[227,231] ([231,232] typeof[232,238] name[239,246] )[246,247] ;[247,248] name[252,257] ;[257,258] }[261,262] )[262,263] ([263,264] name[264,269] ,[269,270] num[271,272] )[272,273] )[275,276] ;[276,277] }[278,279] name[280,285] ([285,286] num[286,287] )[287,288] ;[288,289] name[290,297] ([297,298] num[298,299] )[299,300] ;[300,301] name[302,309] .[309,310] name[310,313] ([313,314] name[314,317] .[317,318] name[318,322] ([322,323] )[323,324] )[324,325] ;[325,326] end=327
```

## parses: tree

```
Program[0,327] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,124]
    id: Identifier[25,30] name="plain"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,124]
      body[0]: VariableDeclaration[41,60] kind="var"
        declarations: VariableDeclarator[45,59]
          id: Identifier[45,50] name="local"
          init: UnaryExpression[53,59] prefix operator="!"
            argument: Identifier[54,59] name="value"
      body[1]: VariableDeclaration[62,87] kind="let"
        declarations: VariableDeclarator[66,86]
          id: Identifier[66,73] name="nothing"
          init: UnaryExpression[76,86] prefix operator="void"
            argument: Identifier[81,86] name="local"
      body[2]: ExpressionStatement[89,114]
        expression: CallExpression[89,113]
          callee: MemberExpression[89,97]
            object: Identifier[89,92] name="log"
            property: Identifier[93,97] name="push"
          arguments: UnaryExpression[98,112] prefix operator="typeof"
            argument: Identifier[105,112] name="nothing"
      body[3]: ExpressionStatement[116,122]
        expression: Identifier[116,121] name="local"
  body[2]: FunctionDeclaration[125,279]
    id: Identifier[134,141] name="inlined"
    params: Identifier[142,147] name="value"
    body: BlockStatement[149,279]
      body: IfStatement[152,277]
        test: CallExpression[159,273]
          callee: ArrowFunctionExpression[160,262]
            body: BlockStatement[166,262]
              body[0]: VariableDeclaration[171,190] kind="var"
                declarations: VariableDeclarator[175,189]
                  id: Identifier[175,180] name="local"
                  init: UnaryExpression[183,189] prefix operator="!"
                    argument: Identifier[184,189] name="value"
              body[1]: VariableDeclaration[194,219] kind="let"
                declarations: VariableDeclarator[198,218]
                  id: Identifier[198,205] name="nothing"
                  init: UnaryExpression[208,218] prefix operator="void"
                    argument: Identifier[213,218] name="local"
              body[2]: ExpressionStatement[223,248]
                expression: CallExpression[223,247]
                  callee: MemberExpression[223,231]
                    object: Identifier[223,226] name="log"
                    property: Identifier[227,231] name="push"
                  arguments: UnaryExpression[232,246] prefix operator="typeof"
                    argument: Identifier[239,246] name="nothing"
              body[3]: ExpressionStatement[252,258]
                expression: Identifier[252,257] name="local"
          arguments[0]: Identifier[264,269] name="value"
          arguments[1]: Literal[271,272] value=0 raw="0"
        consequent: EmptyStatement[276,277]
  body[3]: ExpressionStatement[280,289]
    expression: CallExpression[280,288]
      callee: Identifier[280,285] name="plain"
      arguments: Literal[286,287] value=1 raw="1"
  body[4]: ExpressionStatement[290,301]
    expression: CallExpression[290,300]
      callee: Identifier[290,297] name="inlined"
      arguments: Literal[298,299] value=0 raw="0"
  body[5]: ExpressionStatement[302,326]
    expression: CallExpression[302,325]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments: CallExpression[314,324]
        callee: MemberExpression[314,322]
          object: Identifier[314,317] name="log"
          property: Identifier[318,322] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function plain(value) {
  var local = !value;
  let nothing = void local;
  log.push(typeof nothing);
  local;
}
function inlined(value) {
  if (
    (
      () => {
        var local = !value;
        let nothing = void local;
        log.push(typeof nothing);
        local;
      }
    )(value, 0)
  ) ;
}
plain(1);
inlined(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function plain(value){var local=!value;let nothing=void local;log.push(typeof nothing);local}function inlined(value){if((()=>{var local=!value;let nothing=void local;log.push(typeof nothing);local})(value,0));}plain(1);inlined(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function plain(value){var local=!value;log.push("undefined")}function inlined(value){(()=>{var local=!value;log.push("undefined")})(value,0)}plain(1),inlined(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
function plain(value) {
	var local = !value;
	let nothing = void local;
	log.push(typeof nothing);
	local;
}
function inlined(value) {
	if (
		(() => {
			var local = !value;
			let nothing = void local;
			log.push(typeof nothing);
			local;
		})(value, 0)
	);
}
plain(1);
inlined(0);
console.log(log.join());

```
