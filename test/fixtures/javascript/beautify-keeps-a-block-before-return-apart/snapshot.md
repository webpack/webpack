## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="work" )[37,38] ;[38,39] }[40,41] function[42,50] name[51,52] ([52,53] )[53,54] {[55,56] {[58,59] name[62,66] ([66,67] )[67,68] ;[68,69] }[71,72] return[74,80] num[81,82] ;[82,83] }[84,85] name[86,93] .[93,94] name[94,97] ([97,98] name[98,99] ([99,100] )[100,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,13] name="work"
    body: BlockStatement[16,41]
      body: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="work" raw="\"work\""
  body[1]: FunctionDeclaration[42,85]
    id: Identifier[51,52] name="f"
    body: BlockStatement[55,85]
      body[0]: BlockStatement[58,72]
        body: ExpressionStatement[62,69]
          expression: CallExpression[62,68]
            callee: Identifier[62,66] name="work"
      body[1]: ReturnStatement[74,83]
        argument: Literal[81,82] value=1 raw="1"
  body[2]: ExpressionStatement[86,103]
    expression: CallExpression[86,102]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: CallExpression[98,101]
        callee: Identifier[98,99] name="f"
```

## prints {"mode":"beautify"}: code

```
function work() {
  console.log("work");
}
function f() {
  {
    work();
  }
  return 1;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function work(){console.log("work")}function f(){{work()}return 1}console.log(f());
```

## prints {"mode":"beautify","compress":{}}: code

```
function work() {
  console.log("work");
}
function f() {
  return work(),
  1;
}
console.log(f());
```

## prints {"mode":"copy"}: code

```
function work() {
	console.log("work");
}
function f() {
	{
		work();
	}
	return 1;
}
console.log(f());

```
