## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,19] )[19,20] {[21,22] return[23,29] name[30,36] .[36,37] name[37,42] ;[42,43] }[44,45] function[46,54] name[55,61] ([61,62] name[62,68] )[68,69] {[70,71] name[73,80] .[80,81] name[81,84] ([84,85] delete[85,91] name[92,95] ([95,96] name[96,102] )[102,103] ,[103,104] typeof[105,111] name[112,115] ([115,116] name[116,122] )[122,123] ,[123,124] name[125,131] .[131,132] name[132,137] )[137,138] ;[138,139] }[140,141] name[142,148] ([148,149] {[149,150] name[151,154] name[155,160] ([160,161] )[161,162] {[163,164] name[165,172] .[172,173] name[173,176] ([176,177] string[177,183|178,182]="read" )[183,184] ;[184,185] return[186,192] num[193,194] ;[194,195] }[196,197] }[198,199] )[199,200] ;[200,201] name[202,208] ([208,209] {[209,210] name[211,216] :[216,217] string[218,226|219,225]="second" }[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,12] name="get"
    params: Identifier[13,19] name="target"
    body: BlockStatement[21,45]
      body: ReturnStatement[23,43]
        argument: MemberExpression[30,42]
          object: Identifier[30,36] name="target"
          property: Identifier[37,42] name="value"
  body[1]: FunctionDeclaration[46,141]
    id: Identifier[55,61] name="report"
    params: Identifier[62,68] name="holder"
    body: BlockStatement[70,141]
      body: ExpressionStatement[73,139]
        expression: CallExpression[73,138]
          callee: MemberExpression[73,84]
            object: Identifier[73,80] name="console"
            property: Identifier[81,84] name="log"
          arguments[0]: UnaryExpression[85,103] prefix operator="delete"
            argument: CallExpression[92,103]
              callee: Identifier[92,95] name="get"
              arguments: Identifier[96,102] name="holder"
          arguments[1]: UnaryExpression[105,123] prefix operator="typeof"
            argument: CallExpression[112,123]
              callee: Identifier[112,115] name="get"
              arguments: Identifier[116,122] name="holder"
          arguments[2]: MemberExpression[125,137]
            object: Identifier[125,131] name="holder"
            property: Identifier[132,137] name="value"
  body[2]: ExpressionStatement[142,201]
    expression: CallExpression[142,200]
      callee: Identifier[142,148] name="report"
      arguments: ObjectExpression[149,199]
        properties: Property[151,197] kind="get"
          key: Identifier[155,160] name="value"
          value: FunctionExpression[160,197]
            body: BlockStatement[163,197]
              body[0]: ExpressionStatement[165,185]
                expression: CallExpression[165,184]
                  callee: MemberExpression[165,176]
                    object: Identifier[165,172] name="console"
                    property: Identifier[173,176] name="log"
                  arguments: Literal[177,183] value="read" raw="\"read\""
              body[1]: ReturnStatement[186,195]
                argument: Literal[193,194] value=1 raw="1"
  body[3]: ExpressionStatement[202,230]
    expression: CallExpression[202,229]
      callee: Identifier[202,208] name="report"
      arguments: ObjectExpression[209,228]
        properties: Property[211,226] kind="init"
          key: Identifier[211,216] name="value"
          value: Literal[218,226] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
function get(target) {
  return target.value;
}
function report(holder) {
  console.log(delete get(holder), typeof get(holder), holder.value);
}
report({
  get value() {
    console.log("read");
    return 1;
  },
});
report({ value: "second" });
```

## prints {"mode":"minify"}: code

```
function get(target){return target.value}function report(holder){console.log(delete get(holder),typeof get(holder),holder.value)}report({get value(){console.log("read");return 1}});report({value:"second"});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function get(e){return e.value}function report(e){console.log((get(e),!0),typeof get(e),e.value)}report({get value(){return console.log("read"),1}}),report({value:"second"});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function get(target){return target.value}function report(holder){console.log((get(holder),!0),typeof get(holder),holder.value)}report({get value(){return console.log("read"),1}}),report({value:"second"});
```

## prints {"mode":"copy"}: code

```
function get(target) { return target.value; }
function report(holder) {
	console.log(delete get(holder), typeof get(holder), holder.value);
}
report({ get value() { console.log("read"); return 1; } });
report({ value: "second" });

```
