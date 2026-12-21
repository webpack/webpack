## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,40|32,39]="default" )[40,41] ;[41,42] return[44,50] num[51,52] ;[52,53] }[54,55] function[56,64] name[65,69] ([69,70] name[70,75] =[76,77] name[78,82] ([82,83] )[83,84] )[84,85] {[86,87] return[89,95] name[96,101] ;[101,102] }[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,121] ([121,122] )[122,123] ,[123,124] name[125,129] ([129,130] num[130,131] )[131,132] ,[132,133] name[134,138] ([138,139] name[139,148] )[148,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,13] name="next"
    body: BlockStatement[16,55]
      body[0]: ExpressionStatement[19,42]
        expression: CallExpression[19,41]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,40] value="default" raw="\"default\""
      body[1]: ReturnStatement[44,53]
        argument: Literal[51,52] value=1 raw="1"
  body[1]: FunctionDeclaration[56,104]
    id: Identifier[65,69] name="pick"
    params: AssignmentPattern[70,84]
      left: Identifier[70,75] name="value"
      right: CallExpression[78,84]
        callee: Identifier[78,82] name="next"
    body: BlockStatement[86,104]
      body: ReturnStatement[89,102]
        argument: Identifier[96,101] name="value"
  body[2]: ExpressionStatement[105,151]
    expression: CallExpression[105,150]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments[0]: CallExpression[117,123]
        callee: Identifier[117,121] name="pick"
      arguments[1]: CallExpression[125,132]
        callee: Identifier[125,129] name="pick"
        arguments: Literal[130,131] value=3 raw="3"
      arguments[2]: CallExpression[134,149]
        callee: Identifier[134,138] name="pick"
        arguments: Identifier[139,148] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function next() {
  console.log("default");
  return 1;
}
function pick(value = next()) {
  return value;
}
console.log(pick(), pick(3), pick(undefined));
```

## prints {"mode":"minify"}: code

```
function next(){console.log("default");return 1}function pick(value=next()){return value}console.log(pick(),pick(3),pick(undefined));
```

## prints {"mode":"minify","compress":{"inline":3,"unused":false,"side_effects":false,"reduce_vars":false,"evaluate":false,"collapse_vars":false,"keep_fargs":false},"mangle":false,"module":true}: code

```
function pick(value=(console.log("default"),1)){return value}console.log(pick(),pick(3),pick(void 0));
```

## prints {"mode":"copy"}: code

```
function next() {
	console.log("default");
	return 1;
}
function pick(value = next()) {
	return value;
}
console.log(pick(), pick(3), pick(undefined));

```
