## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] var[40,43] name[44,49] ;[49,50] ([52,53] function[53,61] ([62,63] name[63,72] )[72,73] {[74,75] return[78,84] ([85,86] name[86,95] =[96,97] name[98,103] )[103,104] ;[104,105] }[107,108] )[108,109] ([109,110] name[110,115] )[115,116] ;[116,117] }[118,119] function[120,128] name[129,135] ([135,136] )[136,137] {[138,139] var[141,144] name[145,150] ;[150,151] ([153,154] function[154,162] ([163,164] name[164,173] )[173,174] {[175,176] name[179,188] ++/--[188,190] ;[190,191] }[193,194] )[194,195] ([195,196] name[196,201] )[201,202] ;[202,203] name[205,208] .[208,209] name[209,213] ([213,214] typeof[214,220] name[221,226] )[226,227] ;[227,228] }[229,230] name[231,235] ([235,236] num[236,237] )[237,238] ;[238,239] name[240,246] ([246,247] )[247,248] ;[248,249] name[250,257] .[257,258] name[258,261] ([261,262] name[262,265] .[265,266] name[266,270] ([270,271] )[271,272] ,[272,273] typeof[274,280] name[281,286] )[286,287] ;[287,288] end=289
```

## parses: tree

```
Program[0,289] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,119]
    id: Identifier[25,29] name="sets"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,119]
      body[0]: VariableDeclaration[40,50] kind="var"
        declarations: VariableDeclarator[44,49]
          id: Identifier[44,49] name="unset"
      body[1]: ExpressionStatement[52,117]
        expression: CallExpression[52,116]
          callee: FunctionExpression[53,108]
            params: Identifier[63,72] name="parameter"
            body: BlockStatement[74,108]
              body: ReturnStatement[78,105]
                argument: AssignmentExpression[86,103] operator="="
                  left: Identifier[86,95] name="parameter"
                  right: Identifier[98,103] name="value"
          arguments: Identifier[110,115] name="unset"
  body[2]: FunctionDeclaration[120,230]
    id: Identifier[129,135] name="counts"
    body: BlockStatement[138,230]
      body[0]: VariableDeclaration[141,151] kind="var"
        declarations: VariableDeclarator[145,150]
          id: Identifier[145,150] name="unset"
      body[1]: ExpressionStatement[153,203]
        expression: CallExpression[153,202]
          callee: FunctionExpression[154,194]
            params: Identifier[164,173] name="parameter"
            body: BlockStatement[175,194]
              body: ExpressionStatement[179,191]
                expression: UpdateExpression[179,190] operator="++"
                  argument: Identifier[179,188] name="parameter"
          arguments: Identifier[196,201] name="unset"
      body[2]: ExpressionStatement[205,228]
        expression: CallExpression[205,227]
          callee: MemberExpression[205,213]
            object: Identifier[205,208] name="log"
            property: Identifier[209,213] name="push"
          arguments: UnaryExpression[214,226] prefix operator="typeof"
            argument: Identifier[221,226] name="unset"
  body[3]: ExpressionStatement[231,239]
    expression: CallExpression[231,238]
      callee: Identifier[231,235] name="sets"
      arguments: Literal[236,237] value=1 raw="1"
  body[4]: ExpressionStatement[240,249]
    expression: CallExpression[240,248]
      callee: Identifier[240,246] name="counts"
  body[5]: ExpressionStatement[250,288]
    expression: CallExpression[250,287]
      callee: MemberExpression[250,261]
        object: Identifier[250,257] name="console"
        property: Identifier[258,261] name="log"
      arguments[0]: CallExpression[262,272]
        callee: MemberExpression[262,270]
          object: Identifier[262,265] name="log"
          property: Identifier[266,270] name="join"
      arguments[1]: UnaryExpression[274,286] prefix operator="typeof"
        argument: Identifier[281,286] name="unset"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function sets(value) {
  var unset;
  (
    function (parameter) {
      return parameter = value;
    }
  )(unset);
}
function counts() {
  var unset;
  (
    function (parameter) {
      parameter++;
    }
  )(unset);
  log.push(typeof unset);
}
sets(1);
counts();
console.log(log.join(), typeof unset);
```

## prints {"mode":"minify"}: code

```
const log=[];function sets(value){var unset;(function(parameter){return parameter=value})(unset)}function counts(){var unset;(function(parameter){parameter++})(unset);log.push(typeof unset)}sets(1);counts();console.log(log.join(),typeof unset);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function sets(value){}function counts(){var parameter1,unset;parameter1=unset,parameter1++,log.push("undefined")}sets(1),counts(),console.log(log.join(),typeof unset);
```

## prints {"mode":"copy"}: code

```
const log = [];
function sets(value) {
	var unset;
	(function (parameter) {
		return (parameter = value);
	})(unset);
}
function counts() {
	var unset;
	(function (parameter) {
		parameter++;
	})(unset);
	log.push(typeof unset);
}
sets(1);
counts();
console.log(log.join(), typeof unset);

```
