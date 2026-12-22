## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,33] ;[33,34] if[36,38] ([39,40] name[40,47] )[47,48] return[49,55] name[56,63] .[63,64] name[64,69] ;[69,70] return[72,78] [[79,80] name[80,87] ==/!=/===/!==[88,90] null[91,95] ,[95,96] name[97,106] ==/!=/===/!==[107,110] name[111,118] ,[118,119] !/~[120,121] name[121,128] ,[128,129] name[130,137] ||[138,140] string[141,150|142,149]="default" ][150,151] ;[151,152] }[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,174] ([174,175] )[175,176] ,[176,177] name[178,185] ([185,186] )[186,187] )[187,188] ;[188,189] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
  body[0]: FunctionDeclaration[0,154]
    id: Identifier[9,16] name="inspect"
    body: BlockStatement[19,154]
      body[0]: VariableDeclaration[22,34] kind="var"
        declarations: VariableDeclarator[26,33]
          id: Identifier[26,33] name="missing"
      body[1]: IfStatement[36,70]
        test: Identifier[40,47] name="missing"
        consequent: ReturnStatement[49,70]
          argument: MemberExpression[56,69]
            object: Identifier[56,63] name="missing"
            property: Identifier[64,69] name="value"
      body[2]: ReturnStatement[72,152]
        argument: ArrayExpression[79,151]
          elements[0]: BinaryExpression[80,95] operator="=="
            left: Identifier[80,87] name="missing"
            right: Literal[91,95] raw="null"
          elements[1]: BinaryExpression[97,118] operator="==="
            left: Identifier[97,106] name="undefined"
            right: Identifier[111,118] name="missing"
          elements[2]: UnaryExpression[120,128] prefix operator="!"
            argument: Identifier[121,128] name="missing"
          elements[3]: LogicalExpression[130,150] operator="||"
            left: Identifier[130,137] name="missing"
            right: Literal[141,150] value="default" raw="\"default\""
  body[1]: ExpressionStatement[155,189]
    expression: CallExpression[155,188]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments[0]: CallExpression[167,176]
        callee: Identifier[167,174] name="inspect"
      arguments[1]: CallExpression[178,187]
        callee: Identifier[178,185] name="inspect"
```

## prints {"mode":"beautify"}: code

```
function inspect() {
  var missing;
  if (missing) return missing.value;
  return [
    missing == null,
    undefined === missing,
    !missing,
    missing || "default"
  ];
}
console.log(inspect(), inspect());
```

## prints {"mode":"minify"}: code

```
function inspect(){var missing;if(missing)return missing.value;return[missing==null,undefined===missing,!missing,missing||"default"]}console.log(inspect(),inspect());
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function inspect(){return[!0,!0,!0,"default"]}console.log(inspect(),inspect());
```

## prints {"mode":"copy"}: code

```
function inspect() {
	var missing;
	if (missing) return missing.value;
	return [missing == null, undefined === missing, !missing, missing || "default"];
}
console.log(inspect(), inspect());

```
