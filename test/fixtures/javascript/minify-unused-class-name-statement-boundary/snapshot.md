## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,35] ([35,36] )[36,37] {[38,39] name[41,47] .[47,48] name[48,52] ([52,53] string[53,61|54,60]="object" )[61,62] ;[62,63] return[65,71] {[72,73] }[73,74] ;[74,75] }[76,77] class[78,83] name[84,98] {[99,100] name[102,108] privateId[109,115|110,115]="value" ;[115,116] name[118,124] {[125,126] privateId[127,133|128,133]="value" in[134,136] name[137,146] ([146,147] )[147,148] ;[148,149] }[150,151] }[152,153] ([154,155] function[155,163] ([164,165] )[165,166] {[167,168] name[169,176] .[176,177] name[177,180] ([180,181] name[181,187] .[187,188] name[188,192] ([192,193] string[193,196|194,195]="," )[196,197] )[197,198] ;[198,199] }[200,201] )[201,202] ([202,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,77]
    id: Identifier[26,35] name="getObject"
    body: BlockStatement[38,77]
      body[0]: ExpressionStatement[41,63]
        expression: CallExpression[41,62]
          callee: MemberExpression[41,52]
            object: Identifier[41,47] name="events"
            property: Identifier[48,52] name="push"
          arguments: Literal[53,61] value="object" raw="\"object\""
      body[1]: ReturnStatement[65,75]
        argument: ObjectExpression[72,74]
  body[2]: ClassDeclaration[78,153]
    id: Identifier[84,98] name="UnreadBoundary"
    body: ClassBody[99,153]
      body[0]: PropertyDefinition[102,116] static
        key: PrivateIdentifier[109,115] name="value"
      body[1]: StaticBlock[118,151]
        body: ExpressionStatement[127,149]
          expression: BinaryExpression[127,148] operator="in"
            left: PrivateIdentifier[127,133] name="value"
            right: CallExpression[137,148]
              callee: Identifier[137,146] name="getObject"
  body[3]: ExpressionStatement[154,205]
    expression: CallExpression[154,204]
      callee: FunctionExpression[155,201]
        body: BlockStatement[167,201]
          body: ExpressionStatement[169,199]
            expression: CallExpression[169,198]
              callee: MemberExpression[169,180]
                object: Identifier[169,176] name="console"
                property: Identifier[177,180] name="log"
              arguments: CallExpression[181,197]
                callee: MemberExpression[181,192]
                  object: Identifier[181,187] name="events"
                  property: Identifier[188,192] name="join"
                arguments: Literal[193,196] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function getObject() {
  events.push("object");
  return {};
}
class UnreadBoundary {
  static #value;
  static {
    #value in getObject();
  }
}
(
  function () {
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
var events=[];function getObject(){events.push("object");return{}}class UnreadBoundary{static#value;static{#value in getObject()}}(function(){console.log(events.join(","))})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"format":{"semicolons":true}}: code

```
var events=[];(class{static#value;static{#value in(events.push("object"),{})}}),console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"format":{"semicolons":false}}: code

```
var events=[];(class{static#value
static{#value in(events.push("object"),{})}}),console.log(events.join(","))

```

## prints {"mode":"copy"}: code

```
var events = [];
function getObject() {
	events.push("object");
	return {};
}
class UnreadBoundary {
	static #value;
	static { #value in getObject(); }
}
(function () { console.log(events.join(",")); })();

```
