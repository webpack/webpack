## tokenizes: tokens

```
comment[0,74|2,74|0,2]// var[75,78] name[79,83] =[84,85] {[86,87] name[88,92] :[92,93] {[94,95] }[95,96] }[97,98] ;[98,99] function[100,108] name[109,115] ([115,116] name[116,122] ,[122,123] name[124,127] ,[127,128] name[129,134] )[134,135] {[136,137] name[139,145] [[145,146] name[146,149] ][149,150] =[151,152] name[153,158] ;[158,159] }[160,161] name[162,168] ([168,169] name[169,173] .[173,174] name[174,178] ,[178,179] string[180,187|181,186]="first" ,[187,188] function[189,197] ([198,199] )[199,200] {[201,202] return[204,210] string[211,219|212,218]="called" ;[219,220] }[221,222] )[222,223] ;[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,241] .[241,242] name[242,246] .[246,247] name[247,252] ([252,253] )[253,254] )[254,255] ;[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: VariableDeclaration[75,99] kind="var"
    declarations: VariableDeclarator[79,98]
      id: Identifier[79,83] name="root"
      init: ObjectExpression[86,98]
        properties: Property[88,96] kind="init"
          key: Identifier[88,92] name="held"
          value: ObjectExpression[94,96]
  body[1]: FunctionDeclaration[100,161]
    id: Identifier[109,115] name="assign"
    params[0]: Identifier[116,122] name="target"
    params[1]: Identifier[124,127] name="key"
    params[2]: Identifier[129,134] name="value"
    body: BlockStatement[136,161]
      body: ExpressionStatement[139,159]
        expression: AssignmentExpression[139,158] operator="="
          left: MemberExpression[139,150] computed
            object: Identifier[139,145] name="target"
            property: Identifier[146,149] name="key"
          right: Identifier[153,158] name="value"
  body[2]: ExpressionStatement[162,224]
    expression: CallExpression[162,223]
      callee: Identifier[162,168] name="assign"
      arguments[0]: MemberExpression[169,178]
        object: Identifier[169,173] name="root"
        property: Identifier[174,178] name="held"
      arguments[1]: Literal[180,187] value="first" raw="\"first\""
      arguments[2]: FunctionExpression[189,222]
        body: BlockStatement[201,222]
          body: ReturnStatement[204,220]
            argument: Literal[211,219] value="called" raw="\"called\""
  body[3]: ExpressionStatement[225,256]
    expression: CallExpression[225,255]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: CallExpression[237,254]
        callee: MemberExpression[237,252]
          object: MemberExpression[237,246]
            object: Identifier[237,241] name="root"
            property: Identifier[242,246] name="held"
          property: Identifier[247,252] name="first"
```

## prints {"mode":"beautify"}: code

```
var root = { held: {} };
function assign(target, key, value) {
  target[key] = value;
}
assign(
  root.held,
  "first",
  function () {
    return "called";
  }
);
console.log(root.held.first());
```

## prints {"mode":"minify"}: code

```
var root={held:{}};function assign(target,key,value){target[key]=value}assign(root.held,"first",function(){return"called"});console.log(root.held.first());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e={};e.first=function(){return"called"},console.log(e.first());
```

## prints {"mode":"copy"}: code

```
// The write a helper runs takes its value where the key passed is folded.
var root = { held: {} };
function assign(target, key, value) {
	target[key] = value;
}
assign(root.held, "first", function () {
	return "called";
});
console.log(root.held.first());

```
